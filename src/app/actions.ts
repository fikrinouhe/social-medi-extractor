"use server";

import type { ScrapedData } from "@/lib/types";
import axios from "axios";
import * as cheerio from "cheerio";
import { classifyWebpageContent } from "@/ai/flows/classify-content";

const MAX_PAGES_TO_CHECK = 10;
const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1000;

async function getHtml(url: string): Promise<string | null> {
    try {
        const { data, headers } = await axios.get(url, {
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
                "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8",
            },
            timeout: 15000, // 15 second timeout
        });

        if (!headers['content-type']?.includes('text/html')) {
            console.warn(`Skipping non-HTML content at ${url}`);
            return null;
        }
        
        return data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(`Axios error fetching ${url}: ${error.message}`);
            // Rethrow a more specific error to be caught by the retry logic
            throw new Error(`Failed to fetch: ${error.code || 'Network Error'}`);
        } else {
            console.error(`Failed to fetch ${url}:`, error);
            throw new Error('An unknown error occurred during fetching.');
        }
    }
}

function extractLinks(html: string, baseUrl: string): string[] {
    const $ = cheerio.load(html);
    const links: Set<string> = new Set();
    $('a[href]').each((_, element) => {
        const href = $(element).attr('href');
        if (href) {
            try {
                const absoluteUrl = new URL(href, baseUrl).href;
                links.add(absoluteUrl);
            } catch {
                // Ignore invalid URLs
            }
        }
    });
    return Array.from(links);
}

function findSocialLinks(html: string, baseUrl: string): Omit<ScrapedData, "id" | "sourceUrl" | "error"> {
    const allLinks = extractLinks(html, baseUrl);
    const socialLinks: Omit<ScrapedData, "id" | "sourceUrl" | "error"> = {
        linkedIn: null,
        twitter: null,
        facebook: null,
        instagram: null,
        tiktok: null,
    };
    
    for(const link of allLinks) {
        try {
            const url = new URL(link);
            const hostname = url.hostname.replace(/^www\./, '');

            if (!socialLinks.linkedIn && hostname === 'linkedin.com' && url.pathname.startsWith('/in/')) {
                socialLinks.linkedIn = link;
            } else if (!socialLinks.twitter && (hostname === 'twitter.com' || hostname === 'x.com')) {
                socialLinks.twitter = link;
            } else if (!socialLinks.facebook && hostname === 'facebook.com') {
                socialLinks.facebook = link;
            } else if (!socialLinks.instagram && hostname === 'instagram.com') {
                socialLinks.instagram = link;
            } else if (!socialLinks.tiktok && hostname === 'tiktok.com' && url.pathname.startsWith('/@')) {
                socialLinks.tiktok = link;
            }
        } catch {
            // ignore invalid links
        }
    }
    return socialLinks;
}

function normalizeUrl(url: string): string {
    let normalized = url.trim();
    if (!normalized) return "";
    if (!/^https?:\/\//i.test(normalized)) {
        normalized = 'https://' + normalized;
    }
    try {
        const urlObject = new URL(normalized);
        urlObject.hash = ""; // Remove fragment
        return urlObject.toString();
    } catch {
        return "";
    }
}

async function scrapePage(url: string, baseResult: ScrapedData) {
    const html = await getHtml(url);
    if (!html) return;

    try {
        const classification = await classifyWebpageContent({ url, htmlContent: html });

        if (classification.containsSocialMediaProfiles) {
            const pageSocials = findSocialLinks(html, url);
            if (pageSocials.linkedIn && !baseResult.linkedIn) baseResult.linkedIn = pageSocials.linkedIn;
            if (pageSocials.twitter && !baseResult.twitter) baseResult.twitter = pageSocials.twitter;
            if (pageSocials.facebook && !baseResult.facebook) baseResult.facebook = pageSocials.facebook;
            if (pageSocials.instagram && !baseResult.instagram) baseResult.instagram = pageSocials.instagram;
            if (pageSocials.tiktok && !baseResult.tiktok) baseResult.tiktok = pageSocials.tiktok;
        }
    } catch (e: any) {
        console.error(`Error classifying ${url}:`, e);
        // Don't throw, just log the error and continue
    }
}

async function processSingleUrlAttempt(url: string): Promise<ScrapedData> {
     const normalizedUrl = normalizeUrl(url);
     if (!normalizedUrl) {
        return {
            id: url,
            sourceUrl: url,
            linkedIn: null,
            facebook: null,
            twitter: null,
            instagram: null,
            tiktok: null,
            error: "Invalid URL provided.",
        };
    }
    
    const result: ScrapedData = {
        id: normalizedUrl,
        sourceUrl: normalizedUrl,
        linkedIn: null,
        facebook: null,
        twitter: null,
        instagram: null,
        tiktok: null,
    };

    const homeHtml = await getHtml(normalizedUrl);

    if (!homeHtml) {
        throw new Error("Failed to fetch homepage or it was not HTML.");
    }

    // Always find socials on homepage
    const homeSocials = findSocialLinks(homeHtml, normalizedUrl);
    Object.assign(result, homeSocials);

    // Get internal links to search for social links
    const allLinks = extractLinks(homeHtml, normalizedUrl);
    const internalLinks = allLinks.filter(link => {
        try {
            // Ensure we are only crawling links on the same domain
            return new URL(link).hostname === new URL(normalizedUrl).hostname;
        } catch {
            return false;
        }
    });
    
    const linksToCheck = internalLinks.slice(0, MAX_PAGES_TO_CHECK);

    // No need to check the homepage again
    const filteredLinksToCheck = linksToCheck.filter(link => link !== normalizedUrl);

    await Promise.all(filteredLinksToCheck.map(link => scrapePage(link, result)));

    return result;
}


export async function processSingleUrl(url: string): Promise<ScrapedData> {
    for (let i = 0; i < MAX_RETRIES; i++) {
        try {
            return await processSingleUrlAttempt(url);
        } catch (error: any) {
            console.error(`Attempt ${i + 1} failed for ${url}: ${error.message}`);
            if (i === MAX_RETRIES - 1) {
                // Last attempt failed
                const normalizedUrl = normalizeUrl(url) || url;
                return {
                    id: normalizedUrl,
                    sourceUrl: normalizedUrl,
                    linkedIn: null,
                    facebook: null,
                    twitter: null,
                    instagram: null,
                    tiktok: null,
                    error: `Failed after ${MAX_RETRIES} attempts: ${error.message}`,
                };
            }
            // Wait before retrying
            await new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS));
        }
    }
    // This should be unreachable, but typescript needs a return path
    const normalizedUrl = normalizeUrl(url) || url;
    return {
        id: normalizedUrl,
        sourceUrl: normalizedUrl,
        linkedIn: null,
        facebook: null,
        twitter: null,
        instagram: null,
        tiktok: null,
        error: `Failed after ${MAX_RETRIES} attempts. Unknown error.`,
    };
}

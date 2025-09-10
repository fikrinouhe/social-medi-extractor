"use client";

import type { ScrapedData } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "./ui/skeleton";
import { Facebook, Instagram, Linkedin, Twitter, AlertCircle, Copy, Check } from "lucide-react";
import { TiktokIcon } from "./icons";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Button } from "./ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ResultsTableProps {
  results: ScrapedData[];
  isLoading: boolean;
  urlsToProcess: number;
}

const SocialLink = ({ href, platform, icon: Icon }: { href: string | null; platform: string, icon: React.ElementType }) => {
  if (!href) {
    return <span className="text-muted-foreground">-</span>;
  }
  return (
    <div className="flex items-center justify-center">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors">
              <Icon className="h-6 w-6" />
            </a>
          </TooltipTrigger>
          <TooltipContent>
            <p>{href}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

type SocialPlatform = "linkedIn" | "facebook" | "twitter" | "instagram" | "tiktok";

const HeaderWithCopy = ({ platform, children, results }: { platform: SocialPlatform, children: React.ReactNode, results: ScrapedData[] }) => {
    const [copied, setCopied] = useState(false);

    const onCopy = () => {
        const links = results.map(r => r[platform]).filter(Boolean);
        if (links.length > 0) {
            navigator.clipboard.writeText(links.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    }
    
    const hasLinks = results.some(r => r[platform]);

    return (
        <div className="flex items-center gap-2 justify-center">
            {children}
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onCopy} disabled={!hasLinks}>
                             {copied ? <Check className="h-4 w-4 text-green-500"/> : <Copy className="h-4 w-4"/>}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Copy all {platform.charAt(0).toUpperCase() + platform.slice(1)} links</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
    )
}


export default function ResultsTable({ results, isLoading, urlsToProcess }: ResultsTableProps) {
    const showInitialCard = !isLoading && results.length === 0;

  if (showInitialCard) {
    return (
        <Card className="mt-8 border-dashed border-2">
            <CardHeader className="items-center">
                <CardTitle>Your Results Will Appear Here</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <p className="text-muted-foreground">Enter some URLs above and click "Detect Links" to get started.</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Results</CardTitle>
        {(isLoading && urlsToProcess > 0) && <CardDescription>Scraping in progress ({results.length} / {urlsToProcess} URLs processed)...</CardDescription>}
         {(!isLoading && results.length > 0) && <CardDescription>{results.length} URL(s) processed.</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px] font-bold">Source URL</TableHead>
                <TableHead className="text-center font-bold">
                    <HeaderWithCopy platform="linkedIn" results={results}>
                        LinkedIn
                    </HeaderWithCopy>
                </TableHead>
                <TableHead className="text-center font-bold">
                    <HeaderWithCopy platform="facebook" results={results}>
                        Facebook
                    </HeaderWithCopy>
                </TableHead>
                <TableHead className="text-center font-bold">
                    <HeaderWithCopy platform="twitter" results={results}>
                        Twitter/X
                    </HeaderWithCopy>
                </TableHead>
                <TableHead className="text-center font-bold">
                    <HeaderWithCopy platform="instagram" results={results}>
                        Instagram
                    </HeaderWithCopy>
                </TableHead>
                <TableHead className="text-center font-bold">
                    <HeaderWithCopy platform="tiktok" results={results}>
                        TikTok
                    </HeaderWithCopy>
                </TableHead>
                <TableHead className="font-bold">Error</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && results.length === 0 ? (
                Array.from({ length: urlsToProcess > 0 ? Math.min(urlsToProcess, 5) : 3 }).map((_, i) => (
                  <TableRow key={`skeleton-${i}`}>
                    <TableCell><Skeleton className="h-5 w-4/5" /></TableCell>
                    <TableCell><div className="flex justify-center"><Skeleton className="h-6 w-6 rounded-full" /></div></TableCell>
                    <TableCell><div className="flex justify-center"><Skeleton className="h-6 w-6 rounded-full" /></div></TableCell>
                    <TableCell><div className="flex justify-center"><Skeleton className="h-6 w-6 rounded-full" /></div></TableCell>
                    <TableCell><div className="flex justify-center"><Skeleton className="h-6 w-6 rounded-full" /></div></TableCell>
                    <TableCell><div className="flex justify-center"><Skeleton className="h-6 w-6 rounded-full" /></div></TableCell>
                    <TableCell><Skeleton className="h-5 w-12" /></TableCell>
                  </TableRow>
                ))
              ) : (
                results.map((result) => (
                  <TableRow key={result.id}>
                    <TableCell className="font-medium max-w-[250px] overflow-hidden text-ellipsis whitespace-nowrap">
                        <a href={result.sourceUrl} target="_blank" rel="noopener noreferrer" title={result.sourceUrl}
                          className="hover:underline"
                        >
                          {result.sourceUrl}
                        </a>
                    </TableCell>
                    <TableCell><SocialLink href={result.linkedIn} platform="LinkedIn" icon={Linkedin} /></TableCell>
                    <TableCell><SocialLink href={result.facebook} platform="Facebook" icon={Facebook} /></TableCell>
                    <TableCell><SocialLink href={result.twitter} platform="Twitter/X" icon={Twitter} /></TableCell>
                    <TableCell><SocialLink href={result.instagram} platform="Instagram" icon={Instagram} /></TableCell>
                    <TableCell><SocialLink href={result.tiktok} platform="TikTok" icon={TiktokIcon} /></TableCell>
                     <TableCell className="max-w-[150px]">
                        {result.error && (
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger>
                                        <div className="flex items-center gap-1 text-destructive">
                                            <AlertCircle className="h-4 w-4 flex-shrink-0" />
                                            <span className="overflow-hidden text-ellipsis whitespace-nowrap">{result.error}</span>
                                        </div>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p className="max-w-xs">{result.error}</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        )}
                      </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

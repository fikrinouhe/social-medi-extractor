"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { processSingleUrl } from "@/app/actions";
import type { ScrapedData } from "@/lib/types";
import ResultsTable from "./results-table";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

export default function WebLinkDetective() {
  const [urls, setUrls] = useState("");
  const [results, setResults] = useState<ScrapedData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [urlsToProcess, setUrlsToProcess] = useState(0);
  const [concurrency, setConcurrency] = useState(5);
  const { toast } = useToast();

  const processInBatches = async (urls: string[], batchSize: number) => {
    let errorCount = 0;
    for (let i = 0; i < urls.length; i += batchSize) {
        const batch = urls.slice(i, i + batchSize);
        await Promise.all(batch.map(async (url) => {
            try {
                const data = await processSingleUrl(url);
                if (data.error) {
                    errorCount++;
                }
                setResults(prevResults => [data, ...prevResults]);
            } catch (error) {
                errorCount++;
                console.error(`Failed to process ${url}:`, error);
                setResults(prevResults => [{
                    id: url,
                    sourceUrl: url,
                    linkedIn: null,
                    facebook: null,
                    twitter: null,
                    instagram: null,
                    tiktok: null,
                    error: "An unexpected error occurred while processing this URL."
                }, ...prevResults]);
            }
        }));
    }
    return errorCount;
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const urlList = urls.split("\n").filter(url => url.trim() !== "");
    const uniqueUrls = [...new Set(urlList)];

    if (uniqueUrls.length === 0) {
      toast({
        title: "No URLs provided",
        description: "Please enter at least one URL.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResults([]);
    setUrlsToProcess(uniqueUrls.length);

    const errorCount = await processInBatches(uniqueUrls, concurrency);

    if (errorCount > 0) {
        toast({
            title: `Completed with ${errorCount} error(s)`,
            description: "Some URLs could not be processed successfully.",
            variant: "destructive"
        })
    }

    setIsLoading(false);
  };

  return (
    <>
      <Card className="border-2 border-border/40 shadow-lg">
        <form onSubmit={handleFormSubmit}>
            <CardHeader>
            <CardTitle>Enter Website URLs</CardTitle>
            <CardDescription>
                Enter one URL per line. The application will scan each website to find social media links.
            </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <Textarea
                  placeholder="https://example.com&#10;https://google.com&#10;..."
                  className="min-h-[150px] text-base resize-y"
                  value={urls}
                  onChange={(e) => setUrls(e.target.value)}
                  disabled={isLoading}
                />
                <div className="grid gap-2">
                    <Label htmlFor="concurrency">Concurrency</Label>
                    <Input 
                        id="concurrency" 
                        type="number" 
                        value={concurrency}
                        onChange={(e) => setConcurrency(Math.max(1, parseInt(e.target.value, 10) || 1))}
                        className="max-w-[120px]"
                        disabled={isLoading}
                    />
                    <p className="text-sm text-muted-foreground">
                        Number of URLs to process at the same time. Higher values may be faster but can be less reliable.
                    </p>
                </div>
              </div>
            </CardContent>
            <CardFooter>
                <Button type="submit" disabled={isLoading} size="lg">
                {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                {isLoading ? 'Detecting...' : 'Detect Links'}
                </Button>
            </CardFooter>
        </form>
      </Card>
      
      <ResultsTable results={results} isLoading={isLoading} urlsToProcess={urlsToProcess} />
    </>
  );
}

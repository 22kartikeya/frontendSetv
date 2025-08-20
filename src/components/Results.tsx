
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

interface ResultsProps {
  sequence?: string;
  analysisResults: {
    status: 'success' | 'error' | 'warning' | 'info' | null;
    title?: string;
    message?: string;
    data?: any;
  };
  isLoading?: boolean;
}

const Results: React.FC<ResultsProps> = ({ 
  sequence, 
  analysisResults, 
  isLoading = false 
}) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Results</CardTitle>
          {analysisResults.status && (
            <Badge 
              variant={
                analysisResults.status === 'success' ? 'default' : 
                analysisResults.status === 'error' ? 'destructive' : 
                analysisResults.status === 'warning' ? 'outline' : 
                'secondary'
              }
              className="ml-2"
            >
              {analysisResults.status.charAt(0).toUpperCase() + analysisResults.status.slice(1)}
            </Badge>
          )}
        </div>
        <CardDescription>
          Analysis results and annotations
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="py-12 text-center text-muted-foreground">
            <p>Processing your sequence...</p>
          </div>
        ) : !sequence ? (
          <div className="py-12 text-center text-muted-foreground">
            <p>Enter a sequence to view results</p>
          </div>
        ) : (
          <Tabs defaultValue="summary" className="w-full">
            <TabsList className="w-full grid grid-cols-3">
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="annotations">Annotations</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>
            
            <TabsContent value="summary" className="p-4">
              {analysisResults.status === 'success' ? (
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-base">
                      {analysisResults.title || "Analysis Complete"}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {analysisResults.message || "Your sequence was analyzed successfully."}
                    </p>
                  </div>
                </div>
              ) : analysisResults.status === 'error' ? (
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-base">
                      {analysisResults.title || "Analysis Error"}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {analysisResults.message || "There was an error analyzing your sequence."}
                    </p>
                  </div>
                </div>
              ) : analysisResults.status === 'info' ? (
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-base">
                      {analysisResults.title || "Analysis Info"}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {analysisResults.message || "Additional information about your sequence."}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center text-muted-foreground">
                  <p>No results available</p>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="annotations" className="p-4">
              <div className="space-y-2">
                <div className="bg-muted p-3 rounded-md">
                  <h4 className="font-medium text-sm">Features</h4>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center justify-between bg-background p-2 rounded">
                      <span className="text-sm">Promoter</span>
                      <Badge variant="outline">5-35 bp</Badge>
                    </div>
                    <div className="flex items-center justify-between bg-background p-2 rounded">
                      <span className="text-sm">Coding Region</span>
                      <Badge variant="outline">36-335 bp</Badge>
                    </div>
                    <div className="flex items-center justify-between bg-background p-2 rounded">
                      <span className="text-sm">Terminator</span>
                      <Badge variant="outline">336-365 bp</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="bg-muted p-3 rounded-md">
                  <h4 className="font-medium text-sm">Restriction Sites</h4>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center justify-between bg-background p-2 rounded">
                      <span className="text-sm">EcoRI</span>
                      <Badge variant="outline">50, 120 bp</Badge>
                    </div>
                    <div className="flex items-center justify-between bg-background p-2 rounded">
                      <span className="text-sm">BamHI</span>
                      <Badge variant="outline">200 bp</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="details" className="p-4">
              <div className="space-y-4">
                <div className="bg-muted p-3 rounded-md">
                  <h4 className="font-medium">Sequence Properties</h4>
                  <div className="mt-2 space-y-1">
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <span className="text-muted-foreground">Molecular Weight:</span>
                      <span className="col-span-2">24,560 Da</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <span className="text-muted-foreground">Melting Temp:</span>
                      <span className="col-span-2">82.5°C</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <span className="text-muted-foreground">ORFs:</span>
                      <span className="col-span-2">3 found</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-muted p-3 rounded-md">
                  <h4 className="font-medium">Secondary Structure</h4>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm">Stable hairpin structures predicted at positions 120-140 and 220-240.</p>
                  </div>
                </div>
                
                <div className="bg-muted p-3 rounded-md">
                  <h4 className="font-medium">Sequence Alignment</h4>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm">98% similarity to reference genome</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
};

export default Results;

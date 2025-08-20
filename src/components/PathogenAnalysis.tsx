
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dna, Loader, AlertCircle } from 'lucide-react';

interface PathogenAnalysisProps {
  pathogenResults: {
    pathogenClass: string;
    similarity: string;
    structure: string;
    details: string;
  } | null;
  isLoading: boolean;
}

const PathogenAnalysis: React.FC<PathogenAnalysisProps> = ({ 
  pathogenResults, 
  isLoading 
}) => {
  return (
    <div className="space-y-4">
      {isLoading ? (
        <div className="flex items-center justify-center p-12">
          <Loader className="h-8 w-8 text-genomics-secondary animate-spin" />
          <p className="ml-2 text-muted-foreground">Analyzing pathogen similarity...</p>
        </div>
      ) : !pathogenResults ? (
        <div className="flex flex-col items-center justify-center p-12">
          <AlertCircle className="h-10 w-10 text-muted-foreground mb-2" />
          <p className="text-center text-muted-foreground">
            Enter a sequence to analyze pathogen similarity
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Dna className="h-5 w-5 text-genomics-secondary mr-2" />
              <h3 className="text-lg font-medium">Pathogen Classification</h3>
            </div>
            <Badge 
              variant="secondary" 
              className="ml-2 bg-genomics-secondary text-white"
            >
              {pathogenResults.similarity} Match
            </Badge>
          </div>
          
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-muted p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Pathogen Class</p>
                    <p className="font-medium">{pathogenResults.pathogenClass}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Structure</p>
                    <p className="font-medium">{pathogenResults.structure}</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-muted-foreground mb-1">Analysis Details</p>
                <p>{pathogenResults.details}</p>
              </div>
            </CardContent>
          </Card>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 text-sm">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertCircle className="h-5 w-5 text-yellow-400" />
              </div>
              <div className="ml-3">
                <p className="text-yellow-700">
                  This analysis is for research purposes only. Clinical validation is required for diagnostic use.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PathogenAnalysis;

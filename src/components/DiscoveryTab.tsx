
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SequenceInput from '@/components/SequenceInput';
import PathogenAnalysis from '@/components/PathogenAnalysis';
import SequenceVisualizer from '@/components/SequenceVisualizer';
import SimularityResults from '@/components/SimularityResults';

interface DiscoveryTabProps {
  sequence: string;
  pathogenResults: any;
  pdbRecommendations: any[];
  isLoading: boolean;
  onAnalyze: (seq: string, type: string) => void;
  onUpload: (file: File) => void;
  onSelectPdb: (pdbId: string) => void;
}

const DiscoveryTab: React.FC<DiscoveryTabProps> = ({
  sequence,
  pathogenResults,
  pdbRecommendations,
  isLoading,
  onAnalyze,
  onUpload,
  onSelectPdb
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column - Sequence Input */}
      <div className="lg:col-span-1 space-y-6">
        <SequenceInput 
          onAnalyze={onAnalyze} 
          onUpload={onUpload}
          isLoading={isLoading}
        />
      </div>
      
      {/* Right Column - Analysis Results */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <Tabs defaultValue="pathogen" className="w-full">
              <TabsList className="grid grid-cols-3 mb-4">
                <TabsTrigger value="pathogen">Pathogen Analysis</TabsTrigger>
                <TabsTrigger value="visual">Sequence Visualization</TabsTrigger>
                <TabsTrigger value="similar">Similar Structures</TabsTrigger>
              </TabsList>
              
              <TabsContent value="pathogen">
                <PathogenAnalysis 
                  pathogenResults={pathogenResults} 
                  isLoading={isLoading}
                />
              </TabsContent>
              
              <TabsContent value="visual">
                <SequenceVisualizer 
                  sequence={sequence} 
                  isLoading={isLoading}
                />
              </TabsContent>
              
              <TabsContent value="similar">
                <SimularityResults 
                  pdbRecommendations={pdbRecommendations} 
                  isLoading={isLoading}
                  onSelectPdb={onSelectPdb}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DiscoveryTab;

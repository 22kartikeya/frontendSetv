
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Download, 
  Share2, 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  Ruler, 
  Scissors,
  PanelLeft
} from 'lucide-react';

interface AnalysisToolsProps {
  onToolSelect: (tool: string) => void;
  sequenceLength?: number;
  gcContent?: number;
  isLoading?: boolean;
}

const AnalysisTools: React.FC<AnalysisToolsProps> = ({ 
  onToolSelect, 
  sequenceLength = 0,
  gcContent = 0,
  isLoading = false 
}) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Analysis Tools</CardTitle>
        <CardDescription>
          Tools for analyzing and manipulating the sequence
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="tools" className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="stats">Statistics</TabsTrigger>
          </TabsList>
          
          <TabsContent value="tools" className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant="outline" 
                className="flex flex-col items-center justify-center gap-1 h-16"
                onClick={() => onToolSelect("rotate")}
              >
                <RotateCw className="h-5 w-5" />
                <span className="text-xs">Rotate</span>
              </Button>
              
              <Button 
                variant="outline" 
                className="flex flex-col items-center justify-center gap-1 h-16"
                onClick={() => onToolSelect("zoomIn")}
              >
                <ZoomIn className="h-5 w-5" />
                <span className="text-xs">Zoom In</span>
              </Button>
              
              <Button 
                variant="outline" 
                className="flex flex-col items-center justify-center gap-1 h-16"
                onClick={() => onToolSelect("zoomOut")}
              >
                <ZoomOut className="h-5 w-5" />
                <span className="text-xs">Zoom Out</span>
              </Button>
              
              <Button 
                variant="outline" 
                className="flex flex-col items-center justify-center gap-1 h-16"
                onClick={() => onToolSelect("measure")}
              >
                <Ruler className="h-5 w-5" />
                <span className="text-xs">Measure</span>
              </Button>
              
              <Button 
                variant="outline" 
                className="flex flex-col items-center justify-center gap-1 h-16"
                onClick={() => onToolSelect("restrict")}
              >
                <Scissors className="h-5 w-5" />
                <span className="text-xs">Restriction</span>
              </Button>
              
              <Button 
                variant="outline" 
                className="flex flex-col items-center justify-center gap-1 h-16"
                onClick={() => onToolSelect("motifs")}
              >
                <Search className="h-5 w-5" />
                <span className="text-xs">Find Motifs</span>
              </Button>
              
              <Button 
                variant="outline" 
                className="flex flex-col items-center justify-center gap-1 h-16"
                onClick={() => onToolSelect("download")}
              >
                <Download className="h-5 w-5" />
                <span className="text-xs">Download</span>
              </Button>
              
              <Button 
                variant="outline" 
                className="flex flex-col items-center justify-center gap-1 h-16"
                onClick={() => onToolSelect("share")}
              >
                <Share2 className="h-5 w-5" />
                <span className="text-xs">Share</span>
              </Button>
            </div>
            
            <div className="pt-2">
              <Button 
                variant="secondary" 
                className="w-full"
                onClick={() => onToolSelect("sidebar")}
              >
                <PanelLeft className="h-4 w-4 mr-2" />
                Toggle Side Panel
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="stats" className="p-4">
            {isLoading ? (
              <div className="py-8 text-center text-muted-foreground">
                <p>Calculating statistics...</p>
              </div>
            ) : sequenceLength === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <p>Enter a sequence to view statistics</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-muted rounded-md p-3">
                    <div className="text-sm text-muted-foreground">Length</div>
                    <div className="text-xl font-semibold">{sequenceLength} bp</div>
                  </div>
                  
                  <div className="bg-muted rounded-md p-3">
                    <div className="text-sm text-muted-foreground">GC Content</div>
                    <div className="text-xl font-semibold">{gcContent.toFixed(1)}%</div>
                  </div>
                </div>
                
                <div className="bg-muted rounded-md p-3">
                  <div className="text-sm text-muted-foreground mb-1">Base Composition</div>
                  <div className="grid grid-cols-4 gap-1 text-center">
                    <div className="bg-[#FF5733] text-white rounded p-1">
                      <div className="text-xs">A</div>
                      <div className="font-medium">25%</div>
                    </div>
                    <div className="bg-[#33FF57] text-white rounded p-1">
                      <div className="text-xs">T</div>
                      <div className="font-medium">25%</div>
                    </div>
                    <div className="bg-[#3357FF] text-white rounded p-1">
                      <div className="text-xs">G</div>
                      <div className="font-medium">25%</div>
                    </div>
                    <div className="bg-[#F033FF] text-white rounded p-1">
                      <div className="text-xs">C</div>
                      <div className="font-medium">25%</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default AnalysisTools;

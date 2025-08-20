
import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Loader, FileText, Database, ZoomIn, ZoomOut, RotateCcw, Layers, Eye, EyeOff, SplitSquareVertical } from 'lucide-react';

interface DockingVisualizerProps {
  pdbId: string;
  pubchemId: string;
  isLoading: boolean;
  comparisonMode?: boolean;
  secondaryPdbId?: string;
  secondaryPubchemId?: string;
  onCompareClick?: () => void;
}

const DockingVisualizer: React.FC<DockingVisualizerProps> = ({ 
  pdbId, 
  pubchemId,
  isLoading,
  comparisonMode = false,
  secondaryPdbId,
  secondaryPubchemId,
  onCompareClick
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<'cartoon' | 'surface' | 'stick'>('cartoon');
  const [zoomLevel, setZoomLevel] = useState<number[]>([50]);
  const [showLigand, setShowLigand] = useState(true);
  const [showProtein, setShowProtein] = useState(true);
  
  useEffect(() => {
    if (!containerRef.current || !pdbId || !pubchemId) return;
    
    // In a real app, this would initialize PyMol with docking results
    console.log("PyMol docking visualization would be initialized with:", { 
      pdbId, 
      pubchemId,
      viewMode,
      zoomLevel: zoomLevel[0],
      showLigand,
      showProtein
    });
    
    if (comparisonMode && secondaryPdbId && secondaryPubchemId) {
      console.log("Comparison mode activated with:", {
        primary: { pdbId, pubchemId },
        secondary: { secondaryPdbId, secondaryPubchemId }
      });
    }
    
    return () => {
      console.log("PyMol visualization would be cleaned up here");
    };
  }, [pdbId, pubchemId, viewMode, zoomLevel, showLigand, showProtein, comparisonMode, secondaryPdbId, secondaryPubchemId]);

  const handleRotate = () => {
    console.log("Rotating model");
    // This would rotate the PyMol model in a real implementation
  };

  return (
    <div className="space-y-4">
      {(pdbId && pubchemId) && (
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center">
            <FileText className="h-4 w-4 text-genomics-secondary mr-1" />
            <span className="text-sm font-medium mr-1">PDB:</span>
            <Badge variant="outline">{pdbId}</Badge>
          </div>
          <div className="flex items-center">
            <Database className="h-4 w-4 text-genomics-secondary mr-1" />
            <span className="text-sm font-medium mr-1">PubChem:</span>
            <Badge variant="outline">{pubchemId}</Badge>
          </div>
          
          {comparisonMode && secondaryPdbId && secondaryPubchemId && (
            <>
              <div className="w-full mt-1"></div>
              <div className="flex items-center">
                <SplitSquareVertical className="h-4 w-4 text-genomics-accent mr-1" />
                <span className="text-sm font-medium mr-1">Comparing with:</span>
              </div>
              <div className="flex items-center">
                <FileText className="h-4 w-4 text-genomics-accent mr-1" />
                <span className="text-sm font-medium mr-1">PDB:</span>
                <Badge variant="outline">{secondaryPdbId}</Badge>
              </div>
              <div className="flex items-center">
                <Database className="h-4 w-4 text-genomics-accent mr-1" />
                <span className="text-sm font-medium mr-1">PubChem:</span>
                <Badge variant="outline">{secondaryPubchemId}</Badge>
              </div>
            </>
          )}
        </div>
      )}
      
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center gap-2">
          <Select
            value={viewMode}
            onValueChange={(value) => setViewMode(value as 'cartoon' | 'surface' | 'stick')}
            disabled={isLoading || !pdbId}
          >
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="View mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cartoon">Cartoon</SelectItem>
              <SelectItem value="surface">Surface</SelectItem>
              <SelectItem value="stick">Stick</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleRotate}
            disabled={isLoading || !pdbId}
          >
            <RotateCcw className="h-4 w-4 mr-1" />
            Rotate
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowProtein(!showProtein)}
            disabled={isLoading || !pdbId}
          >
            {showProtein ? <Eye className="h-4 w-4 mr-1" /> : <EyeOff className="h-4 w-4 mr-1" />}
            Protein
          </Button>
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowLigand(!showLigand)}
            disabled={isLoading || !pdbId}
          >
            {showLigand ? <Eye className="h-4 w-4 mr-1" /> : <EyeOff className="h-4 w-4 mr-1" />}
            Ligand
          </Button>
          
          {!comparisonMode && onCompareClick && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={onCompareClick}
              disabled={isLoading || !pdbId}
            >
              <SplitSquareVertical className="h-4 w-4 mr-1" />
              Compare
            </Button>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <ZoomOut className="h-4 w-4" />
        <Slider
          value={zoomLevel}
          onValueChange={setZoomLevel}
          max={100}
          step={1}
          disabled={isLoading || !pdbId}
          className="flex-1"
        />
        <ZoomIn className="h-4 w-4" />
      </div>
      
      <Card className="helix-card h-[400px] relative z-10">
        <CardContent className="p-0 h-full">
          {isLoading ? (
            <div className="h-full flex flex-col items-center justify-center">
              <Loader className="h-10 w-10 text-genomics-secondary animate-spin" />
              <p className="mt-4 text-muted-foreground">Generating docking visualization...</p>
            </div>
          ) : !pdbId || !pubchemId ? (
            <div className="h-full flex flex-col items-center justify-center p-4 molecular-bg">
              <Database className="h-16 w-16 text-muted-foreground" />
              <p className="mt-4 text-center text-muted-foreground">
                Enter PDB ID and PubChem ID to visualize docking results
              </p>
            </div>
          ) : (
            <div 
              ref={containerRef} 
              className="w-full h-full bg-black rounded-md"
              id="docking-pymol-container"
            >
              {/* PyMol viewer would be initialized here */}
              <div className="h-full flex items-center justify-center">
                <p className="text-white">
                  {comparisonMode 
                    ? `Comparing docking of ${pdbId}/${pubchemId} with ${secondaryPdbId}/${secondaryPubchemId}`
                    : `Docking visualization of ${pdbId} with ${pubchemId} (${viewMode} view, zoom: ${zoomLevel[0]}%)`}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DockingVisualizer;

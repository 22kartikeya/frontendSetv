
import React, { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Loader } from 'lucide-react';

interface SequenceVisualizerProps {
  sequence?: string;
  isLoading: boolean;
}

const SequenceVisualizer: React.FC<SequenceVisualizerProps> = ({ 
  sequence, 
  isLoading 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current || !sequence) return;
    
    // In a real app, this would initialize PyMol or similar visualization
    console.log("Sequence visualization would be initialized with:", sequence);
    
    return () => {
      console.log("Visualization would be cleaned up here");
    };
  }, [sequence]);

  const formatSequenceForDisplay = (seq?: string) => {
    if (!seq) return '';
    
    // Format sequence in groups of 10 for better readability
    let formatted = '';
    for (let i = 0; i < seq.length; i += 10) {
      formatted += seq.slice(i, i + 10) + ' ';
      if ((i + 10) % 60 === 0) formatted += '\n';
    }
    return formatted;
  };

  return (
    <Card className="helix-card h-[400px] relative z-10">
      <CardContent className="p-0 h-full">
        {isLoading ? (
          <div className="h-full flex flex-col items-center justify-center">
            <Loader className="h-10 w-10 text-genomics-secondary animate-spin" />
            <p className="mt-4 text-muted-foreground">Generating visualization...</p>
          </div>
        ) : !sequence ? (
          <div className="h-full flex flex-col items-center justify-center p-4 molecular-bg">
            <div className="dna-helix">
              <div className="dna-strand dna-strand-1">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div 
                    key={`base-a-${i}`} 
                    className="dna-base dna-base-a" 
                    style={{ top: `${i * 20}px`, left: i % 2 === 0 ? '-20px' : '20px' }} 
                  />
                ))}
              </div>
              <div className="dna-strand dna-strand-2">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div 
                    key={`base-t-${i}`} 
                    className="dna-base dna-base-t" 
                    style={{ top: `${i * 20}px`, left: i % 2 === 0 ? '20px' : '-20px' }} 
                  />
                ))}
              </div>
            </div>
            <p className="mt-8 text-center text-muted-foreground">
              Enter a sequence to visualize
            </p>
          </div>
        ) : (
          <div 
            ref={containerRef} 
            className="w-full h-full bg-black rounded-md overflow-auto"
            id="sequence-pymol-container"
          >
            {/* Display sequence as text until PyMol integration is fully implemented */}
            <div className="p-4 text-white font-mono">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-2">Sequence Visualization</h3>
                <p className="text-xs text-gray-400 mb-4">
                  Length: {sequence.length} {sequence.length === 1 ? 'base' : 'bases'}
                </p>
                <pre className="overflow-x-auto whitespace-pre-wrap text-xs">
                  {formatSequenceForDisplay(sequence)}
                </pre>
              </div>
              
              <div className="mt-4 p-4 border border-gray-700 rounded-md">
                <p className="text-center text-sm">
                  PyMol 3D visualization would appear here in the complete implementation
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SequenceVisualizer;

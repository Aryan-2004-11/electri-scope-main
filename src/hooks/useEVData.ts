import { useState, useEffect } from 'react';
import { ProcessedData, parseEVData, processEVData } from '@/lib/dataProcessor';

export const useEVData = () => {
  const [data, setData] = useState<ProcessedData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data/Electric_Vehicle_Population_Data.csv');
        
        if (!response.ok) {
          throw new Error('Failed to load data');
        }
        
        const csvText = await response.text();
        const rawData = parseEVData(csvText);
        const processedData = processEVData(rawData);
        
        setData(processedData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { data, loading, error };
};
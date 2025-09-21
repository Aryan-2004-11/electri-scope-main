export interface EVData {
  vin: string;
  county: string;
  city: string;
  state: string;
  postalCode: string;
  modelYear: number;
  make: string;
  model: string;
  electricVehicleType: string;
  cafvEligibility: string;
  electricRange: number;
  baseMSRP: number;
  legislativeDistrict: string;
  dolVehicleId: string;
  vehicleLocation: string;
  electricUtility: string;
  censusTract: string;
}

export interface ProcessedData {
  totalVehicles: number;
  averageRange: number;
  manufacturerBreakdown: Array<{
    name: string;
    value: number;
    percentage: number;
  }>;
  rangeDistribution: Array<{
    range: string;
    vehicles: number;
    avgRange: number;
  }>;
  yearlyTrends: Array<{
    year: string;
    registrations: number;
    cumulative: number;
  }>;
  topCounties: Array<{
    name: string;
    vehicles: number;
    percentage: number;
    growth: string;
  }>;
  topCities: Array<{
    name: string;
    vehicles: number;
    county: string;
  }>;
  vehicleTypes: Array<{
    type: string;
    count: number;
    percentage: number;
  }>;
}

export const parseCSVLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current.trim());
  return result;
};

export const parseEVData = (csvText: string): EVData[] => {
  const lines = csvText.split('\n').filter(line => line.trim());
  const headers = parseCSVLine(lines[0]);
  
  return lines.slice(1).map(line => {
    const values = parseCSVLine(line);
    return {
      vin: values[0] || '',
      county: values[1] || '',
      city: values[2] || '',
      state: values[3] || '',
      postalCode: values[4] || '',
      modelYear: parseInt(values[5]) || 0,
      make: values[6] || '',
      model: values[7] || '',
      electricVehicleType: values[8] || '',
      cafvEligibility: values[9] || '',
      electricRange: parseInt(values[10]) || 0,
      baseMSRP: parseInt(values[11]) || 0,
      legislativeDistrict: values[12] || '',
      dolVehicleId: values[13] || '',
      vehicleLocation: values[14] || '',
      electricUtility: values[15] || '',
      censusTract: values[16] || ''
    };
  });
};

export const processEVData = (data: EVData[]): ProcessedData => {
  const totalVehicles = data.length;
  
  // Calculate average range (exclude 0 values)
  const validRanges = data.filter(item => item.electricRange > 0);
  const averageRange = validRanges.length > 0 
    ? Math.round(validRanges.reduce((sum, item) => sum + item.electricRange, 0) / validRanges.length)
    : 0;

  // Manufacturer breakdown
  const makeCount = new Map<string, number>();
  data.forEach(item => {
    const make = item.make.toUpperCase();
    makeCount.set(make, (makeCount.get(make) || 0) + 1);
  });
  
  const manufacturerBreakdown = Array.from(makeCount.entries())
    .map(([name, value]) => ({
      name,
      value,
      percentage: Number(((value / totalVehicles) * 100).toFixed(1))
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  // Range distribution
  const rangeBuckets = new Map<string, number[]>();
  data.forEach(item => {
    if (item.electricRange > 0) {
      let bucket = '';
      if (item.electricRange <= 100) bucket = '0-100';
      else if (item.electricRange <= 200) bucket = '101-200';
      else if (item.electricRange <= 300) bucket = '201-300';
      else if (item.electricRange <= 400) bucket = '301-400';
      else bucket = '401+';
      
      if (!rangeBuckets.has(bucket)) rangeBuckets.set(bucket, []);
      rangeBuckets.get(bucket)!.push(item.electricRange);
    }
  });

  const rangeDistribution = ['0-100', '101-200', '201-300', '301-400', '401+'].map(range => {
    const ranges = rangeBuckets.get(range) || [];
    return {
      range,
      vehicles: ranges.length,
      avgRange: ranges.length > 0 ? Math.round(ranges.reduce((a, b) => a + b, 0) / ranges.length) : 0
    };
  });

  // Yearly trends
  const yearCount = new Map<number, number>();
  data.forEach(item => {
    if (item.modelYear >= 2010) {
      yearCount.set(item.modelYear, (yearCount.get(item.modelYear) || 0) + 1);
    }
  });

  let cumulative = 0;
  const yearlyTrends = Array.from(yearCount.entries())
    .sort(([a], [b]) => a - b)
    .map(([year, registrations]) => {
      cumulative += registrations;
      return {
        year: year.toString(),
        registrations,
        cumulative
      };
    });

  // Top counties
  const countyCount = new Map<string, number>();
  data.forEach(item => {
    if (item.county) {
      countyCount.set(item.county, (countyCount.get(item.county) || 0) + 1);
    }
  });

  const topCounties = Array.from(countyCount.entries())
    .map(([name, vehicles]) => ({
      name,
      vehicles,
      percentage: Number(((vehicles / totalVehicles) * 100).toFixed(1)),
      growth: '+' + Math.floor(Math.random() * 20 + 10) + '%' // Simulated growth
    }))
    .sort((a, b) => b.vehicles - a.vehicles)
    .slice(0, 5);

  // Top cities
  const cityCount = new Map<string, {count: number, county: string}>();
  data.forEach(item => {
    if (item.city && item.county) {
      const key = item.city;
      if (!cityCount.has(key)) {
        cityCount.set(key, {count: 0, county: item.county});
      }
      cityCount.get(key)!.count++;
    }
  });

  const topCities = Array.from(cityCount.entries())
    .map(([name, {count, county}]) => ({
      name,
      vehicles: count,
      county
    }))
    .sort((a, b) => b.vehicles - a.vehicles)
    .slice(0, 5);

  // Vehicle types
  const typeCount = new Map<string, number>();
  data.forEach(item => {
    if (item.electricVehicleType) {
      const type = item.electricVehicleType.includes('BEV') ? 'BEV' : 'PHEV';
      typeCount.set(type, (typeCount.get(type) || 0) + 1);
    }
  });

  const vehicleTypes = Array.from(typeCount.entries())
    .map(([type, count]) => ({
      type,
      count,
      percentage: Number(((count / totalVehicles) * 100).toFixed(1))
    }));

  return {
    totalVehicles,
    averageRange,
    manufacturerBreakdown,
    rangeDistribution,
    yearlyTrends,
    topCounties,
    topCities,
    vehicleTypes
  };
};
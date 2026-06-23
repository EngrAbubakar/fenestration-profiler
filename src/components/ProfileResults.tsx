import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileCalculation } from '@/lib/calculator-logic';
import { Ruler, Hash, Info } from 'lucide-react';

interface ProfileResultsProps {
  results: ProfileCalculation[];
}

export const ProfileResults: React.FC<ProfileResultsProps> = ({ results }) => {
  return (
    <Card className="w-full shadow-lg border-primary/10">
      <CardHeader className="bg-primary/5">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Ruler className="w-5 h-5 text-primary" />
          Cutting List Results
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 sm:p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-bold">Profile Name</TableHead>
                <TableHead className="font-bold">Length (mm)</TableHead>
                <TableHead className="font-bold">Qty</TableHead>
                <TableHead className="font-bold hidden md:table-cell">Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((profile, index) => (
                <TableRow key={index} className={profile.quantity === 0 ? "opacity-40" : ""}>
                  <TableCell className="font-medium">{profile.name}</TableCell>
                  <TableCell>
                    <span className="font-mono text-primary">{profile.length.toFixed(1)}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Hash className="w-3 h-3 text-muted-foreground" />
                      {profile.quantity}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm hidden md:table-cell">
                    <div className="flex items-center gap-1">
                      <Info className="w-3 h-3" />
                      {profile.description}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-6 p-4 bg-muted/30 rounded-lg border border-dashed text-xs text-muted-foreground">
          <p>* All measurements are in millimeters (mm).</p>
          <p>* Calculation based on standard sliding system deductions.</p>
          <p>* Please verify with your specific profile brand manual before cutting.</p>
        </div>
      </CardContent>
    </Card>
  );
};

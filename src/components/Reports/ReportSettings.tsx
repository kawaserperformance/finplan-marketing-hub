
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Database } from "lucide-react";
import { ReportPeriod, ReportType } from "@/services/marketingReports";

interface ReportSettingsProps {
  businesses: any[];
  selectedBusinessId: string;
  reportType: ReportType;
  reportPeriod: ReportPeriod;
  setSelectedBusinessId: (id: string) => void;
  setReportType: (type: ReportType) => void;
  setReportPeriod: (period: ReportPeriod) => void;
}

const ReportSettings = ({
  businesses,
  selectedBusinessId,
  reportType,
  reportPeriod,
  setSelectedBusinessId,
  setReportType,
  setReportPeriod,
}: ReportSettingsProps) => {
  return (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Database className="h-5 w-5 text-primary" />
          <CardTitle>إعدادات التقارير</CardTitle>
        </div>
        <CardDescription>
          اختر النشاط التجاري ونوع التقرير والفترة الزمنية
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="text-sm font-medium mb-1 block">النشاط التجاري</label>
            <Select
              value={selectedBusinessId}
              onValueChange={setSelectedBusinessId}
            >
              <SelectTrigger>
                <SelectValue placeholder="اختر النشاط التجاري" />
              </SelectTrigger>
              <SelectContent>
                {businesses.map((business) => (
                  <SelectItem key={business.id} value={business.id}>
                    {business.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-1 block">نوع التقرير</label>
            <Select
              value={reportType}
              onValueChange={(value) => setReportType(value as ReportType)}
            >
              <SelectTrigger>
                <SelectValue placeholder="اختر نوع التقرير" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ReportType.BASIC}>أساسي</SelectItem>
                <SelectItem value={ReportType.ADVANCED}>متقدم</SelectItem>
                <SelectItem value={ReportType.COMPREHENSIVE}>شامل</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-1 block">الفترة الزمنية</label>
            <Select
              value={reportPeriod}
              onValueChange={(value) => setReportPeriod(value as ReportPeriod)}
            >
              <SelectTrigger>
                <SelectValue placeholder="اختر الفترة الزمنية" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ReportPeriod.MONTHLY}>شهرية</SelectItem>
                <SelectItem value={ReportPeriod.QUARTERLY}>ربع سنوية</SelectItem>
                <SelectItem value={ReportPeriod.YEARLY}>سنوية</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReportSettings;

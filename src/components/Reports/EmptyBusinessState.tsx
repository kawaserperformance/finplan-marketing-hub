
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const EmptyBusinessState = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>لا يوجد أعمال تجارية</CardTitle>
        <CardDescription>
          لا يمكنك عرض تقارير حتى تقوم بإنشاء نشاط تجاري أولاً
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild>
          <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
        </Button>
      </CardContent>
    </Card>
  );
};

export default EmptyBusinessState;

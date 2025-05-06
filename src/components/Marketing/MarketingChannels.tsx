
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { TrendingUp, Facebook, Instagram, Globe, Youtube, Search, Mail } from "lucide-react";

interface MarketingChannel {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
}

interface MarketingChannelsProps {
  selectedChannels: string[];
  onChannelToggle: (channelId: string) => void;
}

const MarketingChannels = ({ selectedChannels, onChannelToggle }: MarketingChannelsProps) => {
  const marketingChannels: MarketingChannel[] = [
    { id: 'facebook', label: 'فيسبوك', icon: Facebook },
    { id: 'instagram', label: 'انستغرام', icon: Instagram },
    { id: 'google', label: 'إعلانات جوجل', icon: Search },
    { id: 'youtube', label: 'يوتيوب', icon: Youtube },
    { id: 'email', label: 'التسويق بالبريد الإلكتروني', icon: Mail },
    { id: 'website', label: 'الموقع الإلكتروني', icon: Globe },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <TrendingUp className="h-5 w-5 text-primary" />
          <CardTitle>القنوات التسويقية</CardTitle>
        </div>
        <CardDescription>
          اختر القنوات التسويقية التي ستستخدمها في حملتك الإعلانية
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {marketingChannels.map(channel => (
            <div key={channel.id} className="flex items-center space-x-2 space-x-reverse">
              <Checkbox
                id={`channel-${channel.id}`}
                checked={selectedChannels.includes(channel.id)}
                onCheckedChange={() => onChannelToggle(channel.id)}
              />
              <Label
                htmlFor={`channel-${channel.id}`}
                className="flex items-center text-sm font-medium leading-none cursor-pointer"
              >
                <channel.icon className="h-4 w-4 ml-2 text-muted-foreground" />
                {channel.label}
              </Label>
            </div>
          ))}
        </div>

        {selectedChannels.length > 0 && (
          <div className="mt-6 p-4 border rounded-md bg-muted/20">
            <h3 className="font-semibold mb-2">القنوات المختارة</h3>
            <div className="flex flex-wrap gap-2">
              {selectedChannels.map(channelId => {
                const channel = marketingChannels.find(c => c.id === channelId);
                return channel ? (
                  <div key={channelId} className="bg-primary/10 text-primary rounded-full px-3 py-1 text-sm flex items-center">
                    <channel.icon className="h-3 w-3 ml-1" />
                    {channel.label}
                  </div>
                ) : null;
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MarketingChannels;

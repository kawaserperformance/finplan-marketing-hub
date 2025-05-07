
import React from 'react';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Facebook, Instagram, Globe, Youtube, Search, Mail, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface MarketingChannelSelectorProps {
  selectedChannels: string[];
  onChannelToggle: (channelId: string) => void;
}

interface ChannelOption {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  description: string;
  color: string;
}

const MarketingChannelSelector = ({ selectedChannels, onChannelToggle }: MarketingChannelSelectorProps) => {
  // قنوات التسويق مع وصف وألوان مخصصة
  const marketingChannels: ChannelOption[] = [
    { 
      id: 'facebook', 
      label: 'فيسبوك', 
      icon: Facebook,
      description: 'مناسب للتسويق الاجتماعي واستهداف الفئات العمرية',
      color: 'bg-blue-100 hover:bg-blue-200 data-[state=on]:bg-blue-200 text-blue-700'
    },
    { 
      id: 'instagram', 
      label: 'انستغرام', 
      icon: Instagram,
      description: 'مثالي للتسويق بالصور والفيديوهات القصيرة',
      color: 'bg-pink-100 hover:bg-pink-200 data-[state=on]:bg-pink-200 text-pink-700'
    },
    { 
      id: 'google', 
      label: 'إعلانات جوجل', 
      icon: Search,
      description: 'ممتاز للاستهداف بناءً على البحث والنية الشرائية',
      color: 'bg-yellow-100 hover:bg-yellow-200 data-[state=on]:bg-yellow-200 text-yellow-700'
    },
    { 
      id: 'youtube', 
      label: 'يوتيوب', 
      icon: Youtube,
      description: 'فعال للتسويق بالفيديو والوصول لجمهور واسع',
      color: 'bg-red-100 hover:bg-red-200 data-[state=on]:bg-red-200 text-red-700'
    },
    { 
      id: 'email', 
      label: 'التسويق بالبريد الإلكتروني', 
      icon: Mail,
      description: 'مناسب للتواصل المباشر والعروض المخصصة',
      color: 'bg-purple-100 hover:bg-purple-200 data-[state=on]:bg-purple-200 text-purple-700'
    },
    { 
      id: 'website', 
      label: 'الموقع الإلكتروني', 
      icon: Globe,
      description: 'أساسي لبناء الهوية الرقمية وتحويل العملاء',
      color: 'bg-green-100 hover:bg-green-200 data-[state=on]:bg-green-200 text-green-700'
    },
  ];

  // عرض القنوات في مجموعة أزرار متوافقة مع الهاتف
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {marketingChannels.map((channel) => (
          <Card 
            key={channel.id} 
            className={cn(
              "cursor-pointer hover:shadow-md transition-all relative p-4 border-2 overflow-hidden",
              selectedChannels.includes(channel.id) 
                ? "border-primary shadow-sm" 
                : "border-transparent"
            )}
            onClick={() => onChannelToggle(channel.id)}
          >
            {selectedChannels.includes(channel.id) && (
              <div className="absolute top-2 left-2 bg-primary text-white rounded-full p-0.5">
                <Check className="w-3 h-3" />
              </div>
            )}
            
            <div className="flex flex-col items-center text-center">
              <div className={cn(
                "rounded-full p-3 flex items-center justify-center mb-3", 
                channel.color
              )}>
                <channel.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-base mb-1">{channel.label}</h3>
              <p className="text-xs text-muted-foreground leading-tight">{channel.description}</p>
            </div>
          </Card>
        ))}
      </div>

      {selectedChannels.length > 0 && (
        <div className="bg-muted/30 rounded-lg p-4 border border-border/50">
          <h4 className="text-sm font-medium mb-2">القنوات المختارة:</h4>
          <div className="flex flex-wrap gap-2">
            {selectedChannels.map(channelId => {
              const channel = marketingChannels.find(c => c.id === channelId);
              return channel ? (
                <Badge 
                  key={channelId} 
                  className={cn("py-1 border", channel.color)}
                >
                  <channel.icon className="h-3 w-3 ml-1" />
                  {channel.label}
                </Badge>
              ) : null;
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketingChannelSelector;

import { useState } from 'react';
import { Chalet, CHALETS, COUNTRIES, getChaletsByCountry } from '@/data/chalets';
import { ChaletCard } from '@/components/ChaletCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface ChaletSelectorProps {
  selectedChaletId?: string;
  onSelectChalet: (chalet: Chalet, customPrice?: number) => void;
  customPrice?: number;
  onPriceChange?: (price: number) => void;
}

export const ChaletSelector = ({ selectedChaletId, onSelectChalet, customPrice, onPriceChange }: ChaletSelectorProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');

  const filteredChalets = CHALETS.filter(chalet => {
    const matchesSearch = chalet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          chalet.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          chalet.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = selectedCountry === 'all' || chalet.country === selectedCountry;
    return matchesSearch && matchesCountry;
  });

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="ابحث عن شاليه..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pr-9"
        />
      </div>

      <Tabs value={selectedCountry} onValueChange={setSelectedCountry}>
        <TabsList className="w-full grid grid-cols-5">
          <TabsTrigger value="all">الكل</TabsTrigger>
          <TabsTrigger value="uae">الإمارات</TabsTrigger>
          <TabsTrigger value="kuwait">الكويت</TabsTrigger>
          <TabsTrigger value="bahrain">البحرين</TabsTrigger>
          <TabsTrigger value="oman">عمان</TabsTrigger>
        </TabsList>
      </Tabs>

      <ScrollArea className="h-[600px] pr-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredChalets.length > 0 ? (
            filteredChalets.map((chalet) => (
              <ChaletCard
                key={chalet.id}
                chalet={chalet}
                isSelected={selectedChaletId === chalet.id}
                onSelect={() => onSelectChalet(chalet, customPrice)}
                customPrice={selectedChaletId === chalet.id ? customPrice : undefined}
                onPriceChange={selectedChaletId === chalet.id ? onPriceChange : undefined}
              />
            ))
          ) : (
            <div className="col-span-2 text-center py-12 text-muted-foreground">
              لم يتم العثور على شاليهات مطابقة
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

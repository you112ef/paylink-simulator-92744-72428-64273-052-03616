import { Chalet, COUNTRIES } from '@/data/chalets';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star } from 'lucide-react';
import { formatCurrency } from '@/utils/currency';

interface ChaletCardProps {
  chalet: Chalet;
  isSelected: boolean;
  onSelect: () => void;
  customPrice?: number;
  onPriceChange?: (price: number) => void;
}

export const ChaletCard = ({ chalet, isSelected, onSelect, customPrice, onPriceChange }: ChaletCardProps) => {
  const countryInfo = COUNTRIES[chalet.country];
  const displayPrice = customPrice || chalet.pricePerNight;

  return (
    <Card 
      className={`cursor-pointer transition-all hover:shadow-lg ${
        isSelected ? 'ring-2 ring-primary shadow-lg' : ''
      }`}
      onClick={onSelect}
    >
      <div className="relative overflow-hidden rounded-t-lg h-48">
        <img 
          src={chalet.image} 
          alt={chalet.name}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <Badge 
            className="bg-white/90 backdrop-blur-sm text-foreground border-0"
          >
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 ml-1" />
            {chalet.rating}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="mb-2">
          <h3 className="font-bold text-lg mb-1">{chalet.name}</h3>
          <div className="flex items-center text-sm text-muted-foreground gap-1">
            <MapPin className="h-3 w-3" />
            <span>{chalet.location}</span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {chalet.description}
        </p>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {chalet.features.slice(0, 3).map((feature, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {feature}
            </Badge>
          ))}
          {chalet.features.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{chalet.features.length - 3}
            </Badge>
          )}
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-2xl font-bold text-primary">
                {formatCurrency(displayPrice, 'KWD')}
              </span>
              <span className="text-sm text-muted-foreground">/ليلة</span>
            </div>
          </div>
          
          {isSelected && onPriceChange && (
            <div className="space-y-2 pt-3 border-t" onClick={(e) => e.stopPropagation()}>
              <label className="text-sm font-medium text-foreground">تخصيص السعر</label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  step="10"
                  value={displayPrice}
                  onChange={(e) => onPriceChange(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-base border-2 border-primary rounded-lg focus:ring-2 focus:ring-primary font-bold"
                  placeholder="أدخل السعر"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">د.ك</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

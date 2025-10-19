'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowRight, Minus, Plus, Package, Home, Users, Box } from 'lucide-react';
import {
  MoveProfile,
  ItemSize,
  BoxesBand,
  PropertySize,
  StairsLevel,
  ParkingDistance,
  MoveDetails,
  AccessDetails,
} from '@/lib/types';
import { calculateDerivedMove } from '@/lib/move-calculator';

interface ItemsStepProps {
  initialMove?: MoveDetails;
  onComplete: (move: MoveDetails) => void;
}

const ITEM_TYPES = [
  'Box',
  'Chair',
  'Mattress',
  'Sofa',
  'Fridge/Freezer',
  'TV',
  'Desk',
  'Other',
];

export function ItemsStep({ initialMove, onComplete }: ItemsStepProps) {
  const [profile, setProfile] = useState<MoveProfile | null>(
    initialMove?.profile || null
  );

  const [singleItemType, setSingleItemType] = useState(
    initialMove?.singleItem?.type || 'Box'
  );
  const [singleItemSize, setSingleItemSize] = useState<ItemSize>(
    initialMove?.singleItem?.size || 'medium'
  );
  const [singleItemHelper, setSingleItemHelper] = useState(
    initialMove?.singleItem?.needsHelper || false
  );

  const [fewItemsLarge, setFewItemsLarge] = useState(
    initialMove?.fewItems?.largeItems || 0
  );
  const [fewItemsBoxes, setFewItemsBoxes] = useState<BoxesBand>(
    initialMove?.fewItems?.boxesBand || '0-5'
  );
  const [fewItemsHelper, setFewItemsHelper] = useState(
    initialMove?.fewItems?.needsHelper || false
  );

  const [wholePlaceProperty, setWholePlaceProperty] = useState<PropertySize>(
    initialMove?.wholePlace?.property || 'room_studio'
  );
  const [wholePlaceDisassembly, setWholePlaceDisassembly] = useState(
    initialMove?.wholePlace?.disassembly || false
  );
  const [wholePlaceFragile, setWholePlaceFragile] = useState(
    initialMove?.wholePlace?.fragile || false
  );
  const [wholePlaceBoxes, setWholePlaceBoxes] = useState(
    initialMove?.wholePlace?.boxes20plus || false
  );
  const [wholePlaceHelpers, setWholePlaceHelpers] = useState<0 | 1>(
    initialMove?.wholePlace?.helpers || 0
  );

  const [groupPeople, setGroupPeople] = useState(
    initialMove?.group?.people || 2
  );
  const [groupProperty, setGroupProperty] = useState<'room_studio' | '1bed'>(
    initialMove?.group?.avgProperty || 'room_studio'
  );
  const [groupDropoffs, setGroupDropoffs] = useState(
    initialMove?.group?.dropoffs || 1
  );

  const [stairsPickup, setStairsPickup] = useState<StairsLevel>(
    initialMove?.access?.stairsPickup || 'lift'
  );
  const [stairsDropoff, setStairsDropoff] = useState<StairsLevel>(
    initialMove?.access?.stairsDropoff || 'lift'
  );
  const [parkingDistance, setParkingDistance] = useState<ParkingDistance>(
    initialMove?.access?.parkingDistance || '<10'
  );

  const canContinue =
    profile !== null &&
    stairsPickup !== null &&
    stairsDropoff !== null &&
    parkingDistance !== null;

  const handleContinue = () => {
    if (!profile) return;

    const access: AccessDetails = {
      stairsPickup,
      stairsDropoff,
      parkingDistance,
    };

    const moveDetails: MoveDetails = {
      profile,
      access,
      derived: { volumeUnits: 0, laborFactor: 1.0, stopsCount: 1 },
    };

    if (profile === 'single_item') {
      moveDetails.singleItem = {
        type: singleItemType,
        size: singleItemSize,
        needsHelper: singleItemHelper,
      };
    } else if (profile === 'few_items') {
      moveDetails.fewItems = {
        largeItems: fewItemsLarge,
        boxesBand: fewItemsBoxes,
        needsHelper: fewItemsHelper,
      };
    } else if (profile === 'whole_place') {
      moveDetails.wholePlace = {
        property: wholePlaceProperty,
        disassembly: wholePlaceDisassembly,
        fragile: wholePlaceFragile,
        boxes20plus: wholePlaceBoxes,
        helpers: wholePlaceHelpers,
      };
    } else if (profile === 'group') {
      moveDetails.group = {
        people: groupPeople,
        avgProperty: groupProperty,
        dropoffs: groupDropoffs,
      };
    }

    moveDetails.derived = calculateDerivedMove(
      profile,
      access,
      moveDetails.singleItem,
      moveDetails.fewItems,
      moveDetails.wholePlace,
      moveDetails.group
    );

    onComplete(moveDetails);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-semibold mb-2">What are you moving?</h2>
        <p className="text-muted-foreground">
          A few quick choices so we send the right van & team
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ProfileCard
          icon={<Box className="w-8 h-8" />}
          title="One item"
          description="Single piece of furniture or appliance"
          selected={profile === 'single_item'}
          onClick={() => setProfile('single_item')}
        />
        <ProfileCard
          icon={<Package className="w-8 h-8" />}
          title="A few items"
          description="Multiple pieces plus some boxes"
          selected={profile === 'few_items'}
          onClick={() => setProfile('few_items')}
        />
        <ProfileCard
          icon={<Home className="w-8 h-8" />}
          title="My whole place"
          description="Complete house or flat move"
          selected={profile === 'whole_place'}
          onClick={() => setProfile('whole_place')}
        />
        <ProfileCard
          icon={<Users className="w-8 h-8" />}
          title="A group move"
          description="Multiple people, multiple locations"
          selected={profile === 'group'}
          onClick={() => setProfile('group')}
        />
      </div>

      <AnimatePresence mode="wait">
        {profile === 'single_item' && (
          <motion.div
            key="single"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 bg-card border border-border rounded-lg p-5"
          >
            <div>
              <Label htmlFor="item-type">Item type</Label>
              <Select value={singleItemType} onValueChange={setSingleItemType}>
                <SelectTrigger id="item-type" className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ITEM_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Size</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {(['small', 'medium', 'large', 'bulky'] as ItemSize[]).map((size) => (
                  <Button
                    key={size}
                    variant={singleItemSize === size ? 'default' : 'outline'}
                    onClick={() => setSingleItemSize(size)}
                    className="capitalize"
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="single-helper"
                checked={singleItemHelper}
                onCheckedChange={(checked) => setSingleItemHelper(checked as boolean)}
              />
              <Label htmlFor="single-helper" className="cursor-pointer">
                I'll need an extra helper
              </Label>
            </div>
          </motion.div>
        )}

        {profile === 'few_items' && (
          <motion.div
            key="few"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 bg-card border border-border rounded-lg p-5"
          >
            <div>
              <Label>Large items</Label>
              <div className="flex items-center justify-center gap-4 mt-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setFewItemsLarge(Math.max(0, fewItemsLarge - 1))}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="text-2xl font-bold w-12 text-center">{fewItemsLarge}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setFewItemsLarge(Math.min(6, fewItemsLarge + 1))}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div>
              <Label>Boxes</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {(['0-5', '6-10', '11-20', '21+'] as BoxesBand[]).map((band) => (
                  <Button
                    key={band}
                    variant={fewItemsBoxes === band ? 'default' : 'outline'}
                    onClick={() => setFewItemsBoxes(band)}
                  >
                    {band}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="few-helper"
                checked={fewItemsHelper}
                onCheckedChange={(checked) => setFewItemsHelper(checked as boolean)}
              />
              <Label htmlFor="few-helper" className="cursor-pointer">
                I'll need an extra helper
              </Label>
            </div>
          </motion.div>
        )}

        {profile === 'whole_place' && (
          <motion.div
            key="whole"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 bg-card border border-border rounded-lg p-5"
          >
            <div>
              <Label>Property size</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {[
                  { value: 'room_studio', label: 'Room/Studio' },
                  { value: '1bed', label: '1-bed' },
                  { value: '2bed', label: '2-bed' },
                  { value: '3plus', label: '3+ bed' },
                ].map((item) => (
                  <Button
                    key={item.value}
                    variant={wholePlaceProperty === item.value ? 'default' : 'outline'}
                    onClick={() => setWholePlaceProperty(item.value as PropertySize)}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="disassembly"
                  checked={wholePlaceDisassembly}
                  onCheckedChange={(checked) => setWholePlaceDisassembly(checked as boolean)}
                />
                <Label htmlFor="disassembly" className="cursor-pointer">
                  Disassembly needed
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="fragile"
                  checked={wholePlaceFragile}
                  onCheckedChange={(checked) => setWholePlaceFragile(checked as boolean)}
                />
                <Label htmlFor="fragile" className="cursor-pointer">
                  Fragile items
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="boxes"
                  checked={wholePlaceBoxes}
                  onCheckedChange={(checked) => setWholePlaceBoxes(checked as boolean)}
                />
                <Label htmlFor="boxes" className="cursor-pointer">
                  20+ boxes
                </Label>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="whole-helper"
                checked={wholePlaceHelpers === 1}
                onCheckedChange={(checked) => setWholePlaceHelpers(checked ? 1 : 0)}
              />
              <Label htmlFor="whole-helper" className="cursor-pointer">
                Add 1 extra helper
              </Label>
            </div>
          </motion.div>
        )}

        {profile === 'group' && (
          <motion.div
            key="group"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 bg-card border border-border rounded-lg p-5"
          >
            <div>
              <Label>How many people?</Label>
              <div className="flex items-center justify-center gap-4 mt-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setGroupPeople(Math.max(2, groupPeople - 1))}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="text-2xl font-bold w-12 text-center">{groupPeople}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setGroupPeople(Math.min(8, groupPeople + 1))}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div>
              <Label>Average size per person</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Button
                  variant={groupProperty === 'room_studio' ? 'default' : 'outline'}
                  onClick={() => setGroupProperty('room_studio')}
                >
                  Room/Studio
                </Button>
                <Button
                  variant={groupProperty === '1bed' ? 'default' : 'outline'}
                  onClick={() => setGroupProperty('1bed')}
                >
                  1-bed
                </Button>
              </div>
            </div>

            <div>
              <Label>Number of drop-offs</Label>
              <div className="flex items-center justify-center gap-4 mt-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setGroupDropoffs(Math.max(1, groupDropoffs - 1))}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="text-2xl font-bold w-12 text-center">{groupDropoffs}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setGroupDropoffs(Math.min(5, groupDropoffs + 1))}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {profile && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 bg-card border border-border rounded-lg p-5"
        >
          <h3 className="font-semibold">Access details</h3>

          <div>
            <Label>Pickup stairs</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {[
                { value: 'lift', label: 'Lift' },
                { value: '0-1', label: '0-1' },
                { value: '2+', label: '2+' },
              ].map((item) => (
                <Button
                  key={item.value}
                  variant={stairsPickup === item.value ? 'default' : 'outline'}
                  onClick={() => setStairsPickup(item.value as StairsLevel)}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label>Drop-off stairs</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {[
                { value: 'lift', label: 'Lift' },
                { value: '0-1', label: '0-1' },
                { value: '2+', label: '2+' },
              ].map((item) => (
                <Button
                  key={item.value}
                  variant={stairsDropoff === item.value ? 'default' : 'outline'}
                  onClick={() => setStairsDropoff(item.value as StairsLevel)}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label>Parking distance</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {[
                { value: '<10', label: '<10m' },
                { value: '10-30', label: '10-30m' },
                { value: '>30', label: '>30m' },
              ].map((item) => (
                <Button
                  key={item.value}
                  variant={parkingDistance === item.value ? 'default' : 'outline'}
                  onClick={() => setParkingDistance(item.value as ParkingDistance)}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      <Button
        onClick={handleContinue}
        disabled={!canContinue}
        size="lg"
        className="w-full"
      >
        Continue
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );
}

interface ProfileCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  selected: boolean;
  onClick: () => void;
}

function ProfileCard({ icon, title, description, selected, onClick }: ProfileCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative p-6 rounded-lg border-2 transition-all text-left
        ${
          selected
            ? 'border-primary bg-primary/10'
            : 'border-border bg-card hover:border-primary/50'
        }
      `}
      aria-selected={selected}
    >
      <div className="flex flex-col items-start gap-3">
        <div
          className={`
          ${selected ? 'text-primary' : 'text-muted-foreground'}
        `}
        >
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {selected && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
          <svg
            className="w-4 h-4 text-primary-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </button>
  );
}

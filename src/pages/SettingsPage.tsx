import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSettingsStore } from "@/store/settings";
import { togoRegions } from "@/types/togo";
import { useState } from "react";

export function SettingsPage() {
  const { username, region, prefecture, setSettings } = useSettingsStore();
  const [selectedRegion, setSelectedRegion] = useState(region);

  const handleSave = () => {
    // Here you would typically save the settings to a backend API
    console.log("Settings saved:", { username, region, prefecture });
  };

  const handleRegionChange = (value: string) => {
    setSelectedRegion(value);
    setSettings({ region: value, prefecture: "" });
  };

  const prefectures =
    togoRegions.find((r) => r.name === selectedRegion)?.prefectures || [];

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Paramètres</h1>
      <Card>
        <CardHeader>
          <CardTitle>Profil utilisateur</CardTitle>
          <CardDescription>
            Configurez vos informations personnelles et votre localisation.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Nom d'utilisateur</Label>
            <Input
              id="name"
              placeholder="Entrez votre nom"
              value={username}
              onChange={(e) => setSettings({ username: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="region">Région</Label>
            <Select onValueChange={handleRegionChange} value={selectedRegion}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez une région" />
              </SelectTrigger>
              <SelectContent>
                {togoRegions.map((r) => (
                  <SelectItem key={r.name} value={r.name}>
                    {r.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {selectedRegion && (
            <div className="grid gap-2">
              <Label htmlFor="prefecture">Préfecture</Label>
              <Select
                onValueChange={(value) => setSettings({ prefecture: value })}
                value={prefecture}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez une préfecture" />
                </SelectTrigger>
                <SelectContent>
                  {prefectures.map((p) => (
                    <SelectItem key={p.name} value={p.name}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
          <Button onClick={handleSave}>Enregistrer</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

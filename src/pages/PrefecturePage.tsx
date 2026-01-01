import { useParams } from "react-router-dom";
import { subSectors } from "@/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

export function PrefecturePage() {
  const { regionName, prefectureName } = useParams<{
    regionName: string;
    prefectureName: string;
  }>();

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">
        Préfecture de {decodeURIComponent(prefectureName || "")}
      </h1>
      <p className="text-muted-foreground">
        Voici un aperçu des données agricoles pour la préfecture de {decodeURIComponent(prefectureName || "")}.
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>+12%</CardTitle>
            <CardDescription>Production Agricole</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>+25%</CardTitle>
            <CardDescription>Revenu des agriculteurs</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>8</CardTitle>
            <CardDescription>Projets en cours</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>4</CardTitle>
            <CardDescription>Sous-secteurs</CardDescription>
          </CardHeader>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {subSectors.map((sector) => (
          <Card key={sector.name}>
            <CardHeader>
              <CardTitle>{sector.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <NavLink
                to={`/agri-intel/region/${regionName}/prefecture/${prefectureName}/sector/${encodeURIComponent(
                  sector.name
                )}`}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                )}
              >
                Voir les détails
              </NavLink>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

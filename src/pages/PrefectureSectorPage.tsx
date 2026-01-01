import { useParams } from "react-router-dom";
import { subSectors } from "@/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function PrefectureSectorPage() {
  const { sectorName, prefectureName, regionName } = useParams<{
    sectorName: string;
    prefectureName: string;
    regionName: string;
  }>();
  const sector = subSectors.find(
    (s) => s.name === decodeURIComponent(sectorName || "")
  );

  if (!sector) {
    return <div>Sector not found</div>;
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">
        {decodeURIComponent(regionName || "")} /{" "}
        {decodeURIComponent(prefectureName || "")} / {sector.name}
      </h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Acteurs clés</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5">
              {sector.actors.map((actor) => (
                <li key={actor.name}>{actor.name}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Indicateurs</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {sector.indicators.map((indicator) => (
              <div key={indicator.name}>
                <h3 className="font-semibold">{indicator.name}</h3>
                <ul className="list-disc pl-5">
                  {indicator.subIndicators.map((sub) => (
                    <li key={sub}>{sub}</li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

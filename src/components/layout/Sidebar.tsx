import { NavLink, useParams } from "react-router-dom";
import { togoRegions } from "@/types/togo";
import { cn } from "@/lib/utils";
import { Settings } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Sidebar() {
  const { regionName } = useParams();

  return (
    <div className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <NavLink
            to="/agri-intel"
            className="flex items-center gap-2 font-semibold"
          >
            <span className="">Agri-Intel Togo</span>
          </NavLink>
        </div>
        <div className="flex-1">
          <Accordion type="single" collapsible defaultValue={regionName}>
            {togoRegions.map((region) => (
              <AccordionItem key={region.name} value={region.name}>
                <AccordionTrigger className="px-4 py-2 text-sm font-medium">
                  {region.name}
                </AccordionTrigger>
                <AccordionContent>
                  <nav className="grid items-start pl-4 text-sm font-medium">
                    {region.prefectures.map((prefecture) => (
                      <NavLink
                        key={prefecture.name}
                        to={`/agri-intel/region/${encodeURIComponent(
                          region.name
                        )}/prefecture/${encodeURIComponent(prefecture.name)}`}
                        className={({ isActive }) =>
                          cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                            isActive && "bg-muted text-primary"
                          )
                        }
                      >
                        {prefecture.name}
                      </NavLink>
                    ))}
                  </nav>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="mt-auto p-4">
          <NavLink
            to="/agri-intel/settings"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                isActive && "bg-muted text-primary"
              )
            }
          >
            <Settings className="h-4 w-4" />
            Paramètres
          </NavLink>
        </div>
      </div>
    </div>
  );
}



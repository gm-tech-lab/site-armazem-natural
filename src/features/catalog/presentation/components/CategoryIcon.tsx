import type { ComponentType } from "react";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import GrassIcon from "@mui/icons-material/Grass";
import MedicationIcon from "@mui/icons-material/Medication";
import LocalPharmacyIcon from "@mui/icons-material/LocalPharmacy";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import BakeryDiningIcon from "@mui/icons-material/BakeryDining";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import EnergySavingsLeafIcon from "@mui/icons-material/EnergySavingsLeaf";
import type { ProductCategorySlug } from "@/features/catalog/domain/entities/product-category";

export const CATEGORY_ICON_MAP: Record<ProductCategorySlug, ComponentType<SvgIconProps>> = {
  "a-granel": GrassIcon,
  "suplementos-e-proteinas": MedicationIcon,
  vitaminas: LocalPharmacyIcon,
  fitness: FitnessCenterIcon,
  "padaria-e-confeitaria": BakeryDiningIcon,
  "naturais-e-oleos": WaterDropIcon,
  fitoterapicos: EnergySavingsLeafIcon,
};

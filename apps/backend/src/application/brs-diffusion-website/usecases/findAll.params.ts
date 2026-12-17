import { BrsHousingType } from 'src/domain/brs-diffusion-website/brs-diffusion-website.interface';
import { PaginationProps } from 'src/domain/common/paginationProps';

export interface FindAllBrsDiffusionWebsitesParams extends PaginationProps {
  search?: string;
  latitude?: number;
  longitude?: number;
  housingType?: BrsHousingType;
  radius?: number;
}

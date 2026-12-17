import { BrsHousingType } from 'src/domain/brs-diffusion-website/brs-diffusion-website.interface';
import {
  BrsDiffusionWebsiteEntity,
  BrsDiffusionWebsiteEntityWithDistance,
} from 'src/infrastructure/brs-diffusion-website/brs-diffusion-website.entity';
import { PaginationProps } from '../common/paginationProps';

export interface BrsDiffusionWebsiteRepositoryInterface {
  save(
    brsDiffusionWebsite: BrsDiffusionWebsiteEntity,
  ): Promise<BrsDiffusionWebsiteEntity>;
  findAll(
    paginationProps: PaginationProps,
    search?: string,
    housingType?: BrsHousingType,
  ): Promise<[BrsDiffusionWebsiteEntity[], number]>;
  findById(id: string): Promise<BrsDiffusionWebsiteEntity | null>;
  delete(id: string): Promise<void>;
  findAllByLocation(
    paginationProps: PaginationProps,
    latitude: number,
    longitude: number,
    radius: number,
    housingType?: BrsHousingType,
  ): Promise<[BrsDiffusionWebsiteEntityWithDistance[], number]>;
  findNearestOfssByLocation(
    latitude: number,
    longitude: number,
    radius: number,
  ): Promise<BrsDiffusionWebsiteEntityWithDistance[]>;
  findAllByRegion(
    paginationProps: PaginationProps,
    regionId: string,
  ): Promise<[BrsDiffusionWebsiteEntity[], number]>;
  findAllByDepartement(
    paginationProps: PaginationProps,
    departementId: string,
  ): Promise<[BrsDiffusionWebsiteEntity[], number]>;
}

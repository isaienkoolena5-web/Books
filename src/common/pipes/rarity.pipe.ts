import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class RarityPipe implements PipeTransform {
  private readonly allowedRarities = ['common', 'rare', 'epic', 'legendery'];
  transform(value: string) {

    if (!value) {
      throw new BadRequestException('Rariry is required');
    }
    
    if (!this.allowedRarities.includes(value)) {
      throw new BadRequestException(`Invalid rarity. Allowed values: 
        ${this.allowedRarities.join(', ')}`);
    }
    return value;
  }
}
import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode } from '@nestjs/common';
import { VehicleTypeService } from './vehicle-type.service';
import { CreateVehicleTypeDto } from './dto/create-vehicle-type.dto';
import { UpdateVehicleTypeDto } from './dto/update-vehicle-type.dto';
import {deleteVehicleTypeDto} from './dto/delete-vehicle-type.dto'

@Controller('vehicle-type')
export class VehicleTypeController {
  constructor(private readonly vehicleTypeService: VehicleTypeService) {}

  @HttpCode(200)
  @Post('create')
  async create(@Body() createVehicleTypeDto: CreateVehicleTypeDto) {
    return this.vehicleTypeService.create(createVehicleTypeDto);
  }

  @HttpCode(200)
  @Post('delete')
  async delete(@Body() deleteVehicleTypeDto:deleteVehicleTypeDto){
    return this.vehicleTypeService.delete(deleteVehicleTypeDto);
  }


}

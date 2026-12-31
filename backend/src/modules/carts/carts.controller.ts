import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  Req,
  BadRequestException,
} from '@nestjs/common';
import { CartsService } from './carts.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AuthenticatedRequest } from '../../common/types/authenticated-request';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Controller('cart')
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async getCart(@Req() req: AuthenticatedRequest) {
    const userId = req.user?.id;
    return this.cartsService.getCartByUser(userId);
  }

  @Post('items')
  @UseGuards(JwtAuthGuard)
  async addItem(@Req() req: AuthenticatedRequest, @Body() body: AddCartItemDto) {
    // disallow client-written fields
    const forbidden = ['userId', 'cartId', 'price', 'product'];
    for (const f of forbidden) {
      if (Object.prototype.hasOwnProperty.call(body, f)) {
        throw new BadRequestException(`${f} cannot be provided`);
      }
    }
    const userId = req.user?.id;
    return this.cartsService.addItem(userId, body);
  }

  @Patch('items/:productId')
  @UseGuards(JwtAuthGuard)
  async updateItem(
    @Req() req: AuthenticatedRequest,
    @Param('productId') productId: string,
    @Body() body: UpdateCartItemDto,
  ) {
    const forbidden = ['userId', 'cartId', 'product', 'price'];
    for (const f of forbidden) {
      if (Object.prototype.hasOwnProperty.call(body, f)) {
        throw new BadRequestException(`${f} cannot be provided`);
      }
    }
    const userId = req.user?.id;
    return this.cartsService.updateItem(userId, productId, body);
  }

  @Delete('items/:productId')
  @UseGuards(JwtAuthGuard)
  async removeItem(@Req() req: AuthenticatedRequest, @Param('productId') productId: string) {
    const userId = req.user?.id;
    return this.cartsService.removeItem(userId, productId);
  }

  @Delete()
  @UseGuards(JwtAuthGuard)
  async clearCart(@Req() req: AuthenticatedRequest) {
    const userId = req.user?.id;
    return this.cartsService.clearCart(userId);
  }
}

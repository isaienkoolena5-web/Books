import { PositiveNumberPipe } from 'src/common/pipes/positive-number.pipe';
import { ArticleService } from './article.service';
import { Controller, Get, Param, ParseIntPipe, Req, Headers } from '@nestjs/common';

@Controller('/article')

export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}
  @Get()
  findAll() {
    return this.articleService.findAll();
  }

  @Get('/get-auth-header')
  getAuthHeader(@Headers('authorization') token: string) {
    return { token };
  }

  @Get('/get-headers')
  getHeaders(@Headers() headers: Record<string, string>) {
    return headers;
  }

  @Get('/example-1')
  getRequestInfo(@Req() req: Request) {
    return { method: req.method };
  }

  // .../article/6
  @Get('/:id')
  findOne(@Param('id', ParseIntPipe, PositiveNumberPipe) id: number) {
    console.log(id);
    return { id };
  }
}

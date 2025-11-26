import {
  Controller,
  UploadedFile,
  Post,
  UseInterceptors,
  Get,
  Param,
  Res,
  Logger,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as path from 'path';
import { existsSync, createReadStream } from 'fs';
import { Response } from 'express';
import { ApiConsumes, ApiBody, ApiProperty } from '@nestjs/swagger';

const filesPath = path.resolve(__dirname, '../files');

class FileUploadDto {
  @ApiProperty({ type: 'string', format: 'binary' })
  file: any;
}

@Controller('file')
export class FileController {
  private readonly logger = new Logger(FileController.name);

  @Post('/upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: filesPath,
        filename: (req, file, fn) => {
          return fn(
            null,
            `${req.body.ref || file.originalname.split('.')[0]}-${Date.now()}.${
              file.originalname.split('.')[1]
            }`,
          );
        },
      }),
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'List of cats',
    type: FileUploadDto,
  })
  uploadMultipleFiles(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 25000 * 1024 }),
          new FileTypeValidator({
            fileType:
              /^(image\/jpeg|image\/png|application\/pdf|application\/msword|application\/vnd.openxmlformats-officedocument.wordprocessingml.document|application\/vnd.ms-excel|application\/vnd.openxmlformats-officedocument.spreadsheetml.sheet)$/,
          }),
        ],
      }),
    )
    file,
  ) {
    if (file.mimetype.includes('image') || file.mimetype.includes('pdf')) {
      return {
        url: `${process.env.BASE_URL}/file/${file.filename}`,
        filename: file.filename,
      };
    }
    // if file is not image or pdf, delete it
    throw new Error('Invalid file type');
  }

  @Get('/:name') //\/(.*)$|name')
  getFile(@Param('name') name: string, @Res() res: Response) {
    this.logger.log('PARAM', name);
    try {
      if (existsSync(`${filesPath}/${name}`)) {
        const file = createReadStream(`${filesPath}/${name}`);
        file.pipe(res);
      } else {
        this.logger.log('Not exists', `${name}`);
        res.send('');
      }
    } catch (error) {
      this.logger.log(error);
      res.send('');
    }
  }
}

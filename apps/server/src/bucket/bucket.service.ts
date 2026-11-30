import { Injectable, Inject, Logger } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { extname, join, dirname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';
import { SpacesServiceLib, IUploadedMulterFile } from '.';

@Injectable()
export class BucketService {
    private readonly logger = new Logger(BucketService.name);
    private readonly localUploadDir = join(process.cwd(), 'public', 'uploads');

    constructor(@Inject(SpacesServiceLib) private readonly s3: S3Client) {
        if (!fs.existsSync(this.localUploadDir)) {
            fs.mkdirSync(this.localUploadDir, { recursive: true });
        }
    }

    private isLocalStorage(): boolean {
        return (
            process.env.STORAGE_DRIVER === 'local' ||
            !process.env.ACCESS_KEY_ID ||
            process.env.ACCESS_KEY_ID === 'local'
        );
    }

    private getBaseUrl(): string {
        const url = process.env.FILE_URL || process.env.BACKEND_URL || 'http://localhost:9001';
        return url.endsWith('/') ? url.slice(0, -1) : url;
    }

    async upload(file: IUploadedMulterFile, location?: string): Promise<string> {
        const extension = extname(file.originalname);
        const fileName = `${uuidv4()}${extension}`;
        const cleanLocation = (location || '').replace(/^\/+|\/+$/g, '');
        const relativeKey = cleanLocation ? `${cleanLocation}/${fileName}` : fileName;

        if (this.isLocalStorage()) {
            const targetPath = join(this.localUploadDir, relativeKey);
            const targetDir = dirname(targetPath);
            if (!fs.existsSync(targetDir)) {
                fs.mkdirSync(targetDir, { recursive: true });
            }
            await fs.promises.writeFile(targetPath, file.buffer);
            this.logger.log(`File saved locally: ${targetPath}`);
            return `${this.getBaseUrl()}/uploads/${relativeKey}`;
        }

        const command = new PutObjectCommand({
            Bucket: process.env.BUCKET_NAME!,
            Key: relativeKey,
            Body: file.buffer,
            ACL: 'public-read',
            ContentType: file.mimetype,
        });

        await this.s3.send(command);
        return `${this.getBaseUrl()}/${relativeKey}`;
    }

    async uploadDirecFile(file: string, location?: string): Promise<string> {
        const buf = Buffer.from(file.replace(/^data:image\/\w+;base64,/, ''), 'base64');
        const fileName = `${uuidv4()}.png`;
        const cleanLocation = (location || '').replace(/^\/+|\/+$/g, '');
        const relativeKey = cleanLocation ? `${cleanLocation}/${fileName}` : fileName;

        if (this.isLocalStorage()) {
            const targetPath = join(this.localUploadDir, relativeKey);
            const targetDir = dirname(targetPath);
            if (!fs.existsSync(targetDir)) {
                fs.mkdirSync(targetDir, { recursive: true });
            }
            await fs.promises.writeFile(targetPath, buf);
            this.logger.log(`Base64 image saved locally: ${targetPath}`);
            return `${this.getBaseUrl()}/uploads/${relativeKey}`;
        }

        const command = new PutObjectCommand({
            Bucket: process.env.BUCKET_NAME!,
            Key: relativeKey,
            Body: buf,
            ACL: 'public-read',
            ContentEncoding: 'base64',
            ContentType: 'image/png',
        });

        await this.s3.send(command);
        return `${this.getBaseUrl()}/${relativeKey}`;
    }
}

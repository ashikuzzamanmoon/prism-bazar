import { Provider } from '@nestjs/common';
import { S3Client } from '@aws-sdk/client-s3';

export const SpacesServiceLib = 'lib:do-spaces-service';

export const s3Client = new S3Client({
    endpoint: process.env.END_POINT ? `https://${process.env.END_POINT}` : undefined,
    region: process.env.AWS_REGION || 'sfo1',
    credentials: {
        accessKeyId: process.env.ACCESS_KEY_ID || 'local',
        secretAccessKey: process.env.SECRET_ACCESS_KEY || 'local',
    },
    forcePathStyle: true,
});

export const SpacesProvider: Provider<S3Client> = {
    provide: SpacesServiceLib,
    useValue: s3Client,
};

export interface IUploadedMulterFile {
    fieldname: string;
    originalname: string;
    encoding: string;
    mimetype: string;
    buffer: Buffer;
    size: number;
}

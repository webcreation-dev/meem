import { SetMetadata } from '@nestjs/common';

export const CheckRoles = (...roles: string[]) => SetMetadata('roles', roles);

FROM node:20-alpine


WORKDIR /opt/app/src

RUN mkdir /opt/files

LABEL maintainer="Arcadius TCHOKPODO"

LABEL name='MEEM-EAU'

COPY . .

RUN yarn install --force

EXPOSE 3000

CMD ls -la && yarn run build && NODE_ENV=production yarn run start:prod
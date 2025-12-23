import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HttpModule } from '@nestjs/axios';
import { ConversationModule } from './conversation/conversation.module';

@Module({
  imports: [HttpModule, ConversationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

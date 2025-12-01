import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('THE SERVER HAS REACHED SUCCESSFULLY')
    console.log('RIGHT NOW: ', Date.now());
    
    const now = Date.now();
    return next
      .handle()
      .pipe(
        tap(() => console.log(` ${Date.now() - now}ms`)),
      );
  }
}
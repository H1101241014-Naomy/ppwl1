import { serve } from 'bun';
import { increment, getCounter } from './counter';    
serve({
  port: 3000,

  fetch() {
    increment();
    return new Response(`Counter 666: ${getCounter()}`);
  }
}); 
console.log('Server running on http://localhost:3000');
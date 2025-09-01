import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numbers'
})
export class NumbersPipe implements PipeTransform {

  transform(value: number): string {
    if(value===null || value===undefined) return '';
    if(value>=1000000000){
      return (value/100000000).toFixed(1).replace(/\.0$/,'')+'B'
    }
    if(value>=1000000){
      return (value/1000000).toFixed(1).replace(/\.0$/,'')+'M'
    }
    if(value>=1000){
      return (value/1000).toFixed(1).replace(/\.0$/,'')+'K'
    }
    return value.toString();
  }

}

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'displayCreditCard'
})
export class DisplayCreditCardPipe implements PipeTransform {

  transform(value: number,safe :boolean =false): string {
    if (!value) return '';

    let digits = value.toString()

    if(safe){
    digits = digits.slice(-4);
    return 'XXXX-XXXX-XXXX-' + digits;
    }


    let arrDigits : string[] = digits.split('');
    let resultArr : string[] = [];
    for(let i =0;i<arrDigits.length;i+=4){
      for(let j =0;j<4;j++){
        resultArr.push(arrDigits[i+j]);
      }
      if(i<arrDigits.length-5){
        resultArr.push('-');
      }
    }
    return resultArr.join('') 

  }

}


const cl = console.log
import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Data Binding Task';

  searchValue : string = ''
  searchValue1 : string = ''
  searchValue2 : string = ''
  searchValue3 : string = ''
  searchValue4 : string = ''

  

  onSearch(eve : Event):void{
    let val = (eve.target as HTMLInputElement).value
    cl(val)
  }

  onAdd(ele : HTMLInputElement):void{
    cl(ele.value)
    this.searchValue = ele.value

  }

  onAdd1(ele1 : HTMLInputElement):void{
    cl(ele1.value)
    this.searchValue1 = ele1.value

  }

  onAdd2(ele2 : HTMLInputElement):void{
    cl(ele2.value)
    this.searchValue2 = ele2.value

  }

  onAdd3(ele3 : HTMLInputElement):void{
    cl(ele3.value)
    this.searchValue3 = ele3.value

  }

  onAdd4(ele4 : HTMLInputElement):void{
    cl(ele4.value)
    this.searchValue2 = ele4.value

  }
}


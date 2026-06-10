import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-td-form',
  templateUrl: './td-form.component.html',
  styleUrls: ['./td-form.component.scss']
})
export class TdFormComponent implements OnInit {

  @ViewChild('loanForm')loanForm!: NgForm;

  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  onApplyForLoan(){
    if(this.loanForm.invalid){
      this.loanForm.form.markAllAsTouched()
    }
    else{
      this._snackbar.openSnackBar(`APPLIED FOR LOAN..!`);
      this.loanForm.reset()

    }

  }

}

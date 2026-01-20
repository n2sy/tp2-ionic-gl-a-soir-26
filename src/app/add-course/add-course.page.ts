import { Component, inject, OnInit } from '@angular/core';
import { ActionSheetController, ToastController } from '@ionic/angular';
import { Photos } from '../services/photos';
import { GestionCourse } from '../services/gestion-course';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.page.html',
  styleUrls: ['./add-course.page.scss'],
  standalone: false,
})
export class AddCoursePage implements OnInit {
  inputKeyword = '';
  tabKeywords = [];
  tabPhotos = [];
  private toastCtrl = inject(ToastController);
  private actionSheetCtrl = inject(ActionSheetController);
  private photoSer = inject(Photos);
  private gestionCourse = inject(GestionCourse)
  private router = inject(Router)
  
  submitHandler(fValue) {
    console.log(fValue);
    this.gestionCourse.addCourse(
        {
            // title : fValue.title,
            // logo : fValue.logo,
            // author : fValue.author,
            ...fValue,
            keywords : this.tabKeywords,
            photos : this.tabPhotos
        }
    );
    this.presentToast("Cours ajouté avec succès", "success");
    this.router.navigateByUrl("/home")
    
  }
  
  deletePhoto(photoToDelete) {
    let i = this.tabPhotos.indexOf(photoToDelete);
    this.tabPhotos.splice(i, 1);
  }
  
   async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Actions',
      buttons: [
        {
          text : "Prendre une photo",
          icon : 'camera',
          handler : () => {
            this.photoSer.prendrePhoto();
            
          }  
        },
        {
          text : "Choisir depuis la galerie",
          icon : 'image',
          handler : async () => {
           let photosReturned = await this.photoSer.choisirPhoto();
           for (const photo of photosReturned["photos"]) {
                this.tabPhotos.push(photo.webPath);
                
           }
          }  
        },
        {
          text: 'Cancel',
          role: 'cancel',
        },
      ],
    });

    await actionSheet.present();
  }

  async presentToast(message, color) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 1500,
      position: 'bottom',
      color,
    });

    await toast.present();
  }
  
  deleteKeyword(keywordToDelete) {
    let i = this.tabKeywords.indexOf(keywordToDelete);
    this.tabKeywords.splice(i, 1)
  }

  addKeyword() {
    console.log(this.inputKeyword.length);
    
    if (this.tabKeywords.indexOf(this.inputKeyword.trim()) == -1)
      this.tabKeywords.push(this.inputKeyword.trim());
    else this.presentToast('Mot-clé existant', 'warning');

    this.inputKeyword = '';
  }
  constructor() {}

  ngOnInit() {}
}

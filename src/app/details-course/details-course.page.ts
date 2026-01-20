import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GestionCourse } from '../services/gestion-course';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-details-course',
  templateUrl: './details-course.page.html',
  styleUrls: ['./details-course.page.scss'],
  standalone : false
})
export class DetailsCoursePage implements OnInit {
private actRoute = inject(ActivatedRoute)
private courseSer = inject(GestionCourse);
private router = inject(Router);
private alertCtrl = inject(AlertController);
selectedCourse;

 async presentAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmation',
      message: 'Etes-vous sûr de vouloir supprimer ce cours ?',
      buttons: ['Non', 
        {
            text : 'Oui',
            handler : () => {
                this.courseSer.deleteCourse(this.selectedCourse.id);
                this.router.navigateByUrl("/home")
            }
        }
      ],
    });

    await alert.present();
  }
  constructor() { }

  ngOnInit() {
   this.selectedCourse = this.courseSer.getCourseById(this.actRoute.snapshot.paramMap.get('id'));
   console.log(this.selectedCourse);
   
    
  }

}

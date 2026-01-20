import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({
  providedIn: 'root',
})
export class Photos {
    
    async prendrePhoto() {
      let photoPrise = await Camera.getPhoto(
            {
                source : CameraSource.Camera,
                quality : 90,
                resultType : CameraResultType.DataUrl
                
            }
        );
        return photoPrise;
        
   
    }
    
    async choisirPhoto() {
       let selectedPhotos =  await Camera.pickImages(
            {
                quality : 90,
                limit : 3,
            }
        );
        return selectedPhotos;
        
        
    }
  
}

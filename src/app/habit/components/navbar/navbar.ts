import { Component, inject } from '@angular/core';
import habitRoutes from '../../habit.routes';
import { AuthService } from '@auth/services/auth-service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ICONS_MAP } from '@utils/lucide-icons-navbar';
import { UserNavbar } from '../user-navbar/user-navbar';
import { LucideDynamicIcon, LucideLogOut } from '@lucide/angular';


@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, UserNavbar, LucideDynamicIcon, LucideLogOut],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css','../../../shared/styles/accesibility.css'],
  host:{
    '[class.open]':'isOpen'
  }
})
export class Navbar {
  routes=habitRoutes[0].children?.filter(r=>r.path!=='**').map(r=>({
    ...r,
    iconObj: r.data?.['icon'] ? ICONS_MAP[r.data['icon']]: null
  }));
  private authSvc=inject(AuthService);
  private router=inject(Router);
  user=this.authSvc.user;

  isOpen=false;

  toggleMenu(){
    this.isOpen=!this.isOpen;
  }

  closeMenu(){
    this.isOpen=false;
  }

  logout(){
    this.authSvc.logout().subscribe({
      next:()=>{
        this.router.navigateByUrl('/');
      }
    })
  }
}

import { Component, inject } from '@angular/core';
import habitRoutes from '../../habit.routes';
import { AuthService } from '@auth/services/auth-service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ICONS_MAP } from '@utils/lucide-icons-navbar';
import { UserNavbar } from '../user-navbar/user-navbar';
import { LucideDynamicIcon, LucideLogOut } from '@lucide/angular';
import { LogOut } from 'lucide';


@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, UserNavbar, LucideDynamicIcon, LucideLogOut],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  routes=habitRoutes[0].children?.filter(r=>r.path!=='**').map(r=>({
    ...r,
    iconObj: r.data?.['icon'] ? ICONS_MAP[r.data['icon']]: null
  }));
  logOutIcon=LogOut;
  private authSvc=inject(AuthService);
  private router=inject(Router);
  user=this.authSvc.user;

  logout(){
    this.authSvc.logout().subscribe({
      next:()=>{
        this.router.navigateByUrl('/');
      }
    })
  }
}

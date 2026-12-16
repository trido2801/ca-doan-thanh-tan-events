import '@fontsource-variable/nunito';
import '@fontsource-variable/baloo-2';
import './style.css';

export const metadata={title:'Đà Lạt gọi ca đoàn ơi! | Ca đoàn Thanh Tân',description:'Chuyến xe Đà Lạt – Đơn Dương, 08–10/01/2027'};
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="vi"><body>{children}</body></html>;
}
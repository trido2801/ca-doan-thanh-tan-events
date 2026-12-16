import {CalendarDays,Info} from 'lucide-react';
import Music from './music';
import {Landscape,ThanhThat} from './art';
import Boarding from './boarding';
import Trip from './trip';

export default function Page(){
  return <main>
    <Landscape/>
    <header>
      <div className="brand"><Music/><div>Họ đạo Trung Minh<strong>Ca đoàn Thanh Tân</strong></div></div>
      <div className="heading"><h1>ĐÀ LẠT GỌI CA ĐOÀN <em>ƠI!</em></h1><div>Tham quan – Kết nối Đà Lạt – Đơn Dương <span><CalendarDays size={17}/>08–10/01/2027</span></div></div>
      <div className="trip-info"><details><summary><Info size={19}/>Thông tin chuyến đi</summary><article>
        <strong>Tạm đóng: 1.000.000 đồng/người</strong><p>Hạn đăng ký: 20/12/2026</p><p>Hành trang: Đạo phục, áo ấm, chăn hoặc túi ngủ, giày thể thao.</p>Người nhà có thể đi cùng. Không nhận trẻ em dưới 6 tuổi.
      </article></details><ThanhThat/></div>
    </header>
    <div className="boarding"><Boarding demo={process.env.TRIP_MODE!=='live'} form={process.env.GOOGLE_FORM_URL||''}/></div>
    <Trip/>
  </main>;
}
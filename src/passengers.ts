export interface Passenger {
  id: string;
  fullName: string;
  gender?: 'Nam' | 'Nữ';
  note?: string;
  registeredAt: string;
  seatNumber: number;
}

export const capacity = 40;
export const names = ['Minh Anh','Quốc Bảo','Thanh Vy','Hoàng Nam','Thảo My','Đức Huy','Ngọc Mai','Gia Hân','Tuấn Anh','Bảo Trân','Hải Đăng','Thu Hà','Nhật Minh','Kim Ngân','Thiên Ân','Phương Linh','Đình Khoa','Khánh Ly','Anh Thư','Hữu Phúc','Bích Ngọc','Quang Vinh','Yến Nhi','Minh Khang','Trúc Lam','Văn Khôi','Hoài An','Thanh Tâm','Nguyễn Thị Hồng Nhung','Thành Đạt','Thùy Dương','Hồng Phúc','Mai Chi','Khánh An','Quốc Việt','Tú Uyên','Bảo Ngọc','Ngọc Hân','Thùy Linh','Đức Anh','Hà My','An Bình'];
export function demoPassenger(index: number, time: number): Passenger {
  return {id: `demo-${index}`, fullName: names[index % names.length], registeredAt: new Date(time).toISOString(), seatNumber: index+1};
}
export interface Snapshot {
  passengers: Passenger[];
  updated: number;
  form: string;
}
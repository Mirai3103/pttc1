import type { I18nKey } from './i18n';

export type HubId = 'dongdinh' | 'tinhphong' | 'thanhhoa';

export interface WarehouseHub {
  id: HubId;
  titleKey: I18nKey;
  tagKey: I18nKey;
  addrKey: I18nKey;
  img: string;
  viAlt: string;
  enAlt: string;
  viCaption: string;
  enCaption: string;
  corridorX: number;
}

export const WAREHOUSE_HUBS: WarehouseHub[] = [
  {
    id: 'dongdinh',
    titleKey: 'hub1_title',
    tagKey: 'hub1_tag',
    addrKey: 'hub1_addr',
    img: '/assets/logistics-fleet.jpg',
    viAlt: 'Hai xe tải hạng nặng chuyên chở hóa chất của PTTC JSC đậu tại bãi kho Quảng Ngãi',
    enAlt: 'PTTC JSC heavy chemical transport trucks parked at the Quang Ngai warehouse yard',
    viCaption:
      'Kho 1 Đồng Dinh (Nghĩa Hành, Quảng Ngãi) & đội xe vận tải hóa chất chuyên dụng phục vụ phân phối miền Trung và toàn quốc.',
    enCaption:
      'Warehouse 1 at Dong Dinh Industrial Cluster (Quang Ngai) with specialized PTTC JSC chemical transport fleet.',
    corridorX: 36,
  },
  {
    id: 'tinhphong',
    titleKey: 'hub2_title',
    tagKey: 'hub2_tag',
    addrKey: 'hub2_addr',
    img: '/assets/warehouse-yard.jpg',
    viAlt: 'Kho 2 và nhà xưởng tại Khu công nghiệp Tịnh Phong, Quảng Ngãi',
    enAlt: 'Warehouse 2 and staging facility in Tinh Phong Industrial Zone, Quang Ngai',
    viCaption:
      'Kho 2 & Nhà xưởng tại KCN Tịnh Phong, Quảng Ngãi — nằm sát trục lọc hóa dầu Dung Quất (BSR), thuận tiện trung chuyển vật tư & lưu huỳnh.',
    enCaption:
      'Warehouse 2 & Facility in Tinh Phong Industrial Zone, Quang Ngai — directly adjacent to the Dung Quat Refinery (BSR) supply corridor.',
    corridorX: 155,
  },
  {
    id: 'thanhhoa',
    titleKey: 'hub3_title',
    tagKey: 'hub3_tag',
    addrKey: 'hub3_addr',
    img: '/assets/warehouse-loading.jpg',
    viAlt: 'Kho 3 tại Thanh Hóa trang bị xe nâng và khu đóng rút container chuyên nghiệp',
    enAlt: 'Warehouse 3 in Thanh Hoa with forklift and container loading area',
    viCaption:
      'Kho 3 tại Thanh Hóa trang bị xe nâng và khu đóng rút container chuyên nghiệp, đảm bảo cấp hàng liên tục cho NSRP và khu vực phía Bắc.',
    enCaption:
      'Warehouse 3 in Thanh Hoa equipped for safe forklift & container handling serving Nghi Son Refinery (NSRP) and Northern plants.',
    corridorX: 424,
  },
];

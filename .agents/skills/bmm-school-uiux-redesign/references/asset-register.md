# Image, document and external media register

7 December 2026. Page IDs refer to the [64 public HTML pages and their related checks](content-functionality-inventory.md#page-inventory). This register inventories public HTML image references, inline background references, linked or embedded documents, Drive resources and linked video. It records URLs or stable object paths, with duplicates across pages collapsed.

| Asset class | Distinct count | Scope and checks |
| --- | --- | --- |
| Image object paths | 167 | BMM local and storage paths referenced by rendered-image markup, inline CSS or gallery image links. Signed copies are grouped by host and path. |
| Direct PDF URLs | 47 | Of these, 46 returned HTTP 200 with a PDF content type, including 16 issued-certificate URLs counted at P47. One legacy fitness link returned HTTP 404. |
| Drive targets | 52 | All returned HTTP 200 HTML landing responses. The endpoint alone cannot confirm access to the underlying file, contents or approved sharing. |
| Linked videos | 5 | Distinct video destinations observed in activity and news content. The institutional channel, embedded maps and contact services appear in the [functionality inventory](content-functionality-inventory.md#media-documents-and-integrations). |

Images and documents are inventoried as references. Signed media references below contain only stable object paths with no signing parameters. Browser sampling rendered core pictures such as the home campus hero. HEAD checks on the sampled signed URLs returned HTTP 403. Verify image availability via normal browser loading or original school asset files. Classify inaccessible public assets and plain site backgrounds by the checks below and ask for original files. Full external stylesheet background assets, off-site file contents, publication rights and the full accessibility of each PDF require follow-up by source owners.

## Images

| Host | Object or path | Source IDs | Audit status |
| --- | --- | --- | --- |
| BMM site | [/img/courses_offered_bg.jpg](https://bmmschoolpampady.co.in/img/courses_offered_bg.jpg) | P21 | HTTP 404 |
| BMM site | [/img/facultybg.jpg](https://bmmschoolpampady.co.in/img/facultybg.jpg) | P26 | HTTP 404 |
| BMM site | [/img/footerlogo.png](https://bmmschoolpampady.co.in/img/footerlogo.png) | P01, P05, P06, P07, P08, P09, P10, P11, P12, P13, P14, P15, P16, P17, P18, P19, P20, P21, P22, P23, P24, P25, P26, P27, P28, P29, P30, P31, P32, P33, P34, P35, P36, P37, P39, P40, P41, P42, P43, P44, P45, P46, P47, P49, P50, P51, P52, P53, P54, P55, P56, P57, P58, P59, P60, P61, P62, P63, P64, P65, P66, P67, P68 | HTTP 200 |
| BMM site | [/img/logo.png](https://bmmschoolpampady.co.in/img/logo.png) | P01, P05, P06, P07, P08, P09, P10, P11, P12, P13, P14, P15, P16, P17, P18, P19, P20, P21, P22, P23, P24, P25, P26, P27, P28, P29, P30, P31, P32, P33, P34, P35, P36, P37, P38, P39, P40, P41, P42, P43, P44, P45, P46, P47, P49, P50, P51, P52, P53, P54, P55, P56, P57, P58, P59, P60, P61, P62, P63, P64, P65, P66, P67, P68 | HTTP 200 |
| Signed media bucket | `/bmmschoolpampady/local/gallery/297.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/297_O.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/298.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/298_O.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/317.jpg` | P10, P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/317_O.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/318.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/318_O.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/319.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/319_O.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/320.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/320_O.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/321.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/321_O.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/322.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/322_O.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/323.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/323_O.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/324.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/324_O.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/325.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/325_O.jpg` | P46 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/352.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/352_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/354.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/354_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/355.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/355_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/356.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/356_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/357.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/357_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/358.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/358_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/360.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/360_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/361.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/361_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/362.jpg` | P10, P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/362_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/363.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/363_O.jpg` | P45 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/366.jpg` | P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/366_O.jpg` | P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/377.jpg` | P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/377_O.jpg` | P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/380.jpg` | P10, P44 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/380_O.jpg` | P44 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/381.jpg` | P44 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/381_O.jpg` | P44 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/383.jpg` | P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/383_O.jpg` | P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/385.jpg` | P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/385_O.jpg` | P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/386.jpg` | P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/386_O.jpg` | P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/387.jpg` | P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/387_O.jpg` | P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/388.jpg` | P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/388_O.jpg` | P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/389.jpg` | P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/389_O.jpg` | P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/390.jpg` | P10, P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/390_O.jpg` | P43 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/392.jpg` | P10, P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/392_O.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/393.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/393_O.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/401.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/401_O.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/402.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/402_O.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/403.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/403_O.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/404.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/404_O.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/405.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/405_O.jpg` | P42 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/406.jpg` | P10, P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/406_O.jpg` | P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/407.jpg` | P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/407_O.jpg` | P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/408.jpg` | P01, P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/408_O.jpg` | P01, P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/409.jpg` | P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/409_O.jpg` | P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/410.jpg` | P01, P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/410_O.jpg` | P01, P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/411.jpg` | P01, P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/411_O.jpg` | P01, P41 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/412.jpg` | P01, P10, P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/412_O.jpg` | P01, P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/413.jpg` | P01, P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/413_O.jpg` | P01, P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/414.jpg` | P01, P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/414_O.jpg` | P01, P40 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/419.jpg` | P01, P39 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/419_O.jpg` | P01, P39 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/420.jpg` | P01, P10, P39 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/gallery/420_O.jpg` | P01, P39 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/banner/banner1.jpg` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/banner/banner2.jpg` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/banner/banner3.jpg` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/banner/banner4.jpg` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/banner/banner5.jpg` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/contactimage/contactimage.jpg` | P30 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/icons/1.png` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/icons/2.png` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/icons/3.png` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/icons/4.png` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/icons/5.png` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/indexphotos1/one.jpg` | P01 | Signed image reference |
| Signed media bucket | `/bmmschoolpampady/local/img/indexphotos2/two.jpg` | P01 | Signed image reference |
| BMM site | [/img/facilities/facility.jpg](https://bmmschoolpampady.co.in/img/facilities/facility.jpg) | P67 | HTTP 404 |
| BMM site | [/img/nallapadam1.jpg](https://bmmschoolpampady.co.in/img/nallapadam1.jpg) | P68 | HTTP 404 |
| BMM site | [/img/nallapadam2.jpg](https://bmmschoolpampady.co.in/img/nallapadam2.jpg) | P68 | HTTP 404 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/c1005572.jpg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/c1005572.jpg) | P01 | HTTP 403 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/c1005582.jpg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/c1005582.jpg) | P01 | HTTP 403 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005532_1_1774949977.png](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005532_1_1774949977.png) | P12 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005532_1_1790241879.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005532_1_1790241879.jpeg) | P12 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005532_2_1790241879.png](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005532_2_1790241879.png) | P12 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005552_1_1781169795.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005552_1_1781169795.jpeg) | P16 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005552_1_1791525366.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005552_1_1791525366.jpeg) | P16 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005552_2_1781169795.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005552_2_1781169795.jpeg) | P16 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005552_3_1781169795.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005552_3_1781169795.jpeg) | P16 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005552_4_1781169795.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005552_4_1781169795.jpeg) | P16 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005552_5_1781169795.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005552_5_1781169795.jpeg) | P16 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005552_6_1781169795.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005552_6_1781169795.jpeg) | P16 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005552_7_1781169795.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005552_7_1781169795.jpeg) | P16 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_1_1778827705.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_1_1778827705.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_1_1778831283.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_1_1778831283.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_2_1778827705.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_2_1778827705.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_2_1778831283.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_2_1778831283.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_3_1778827705.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_3_1778827705.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_3_1778831284.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_3_1778831284.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_4_1778827705.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_4_1778827705.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_4_1778831284.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_4_1778831284.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_6_1778827705.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_6_1778827705.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_7_1778827705.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_7_1778827705.jpeg) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_8_1778827705.png](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_8_1778827705.png) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005554_9_1778827705.png](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005554_9_1778827705.png) | P09 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005561_1_1783583621.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005561_1_1783583621.jpeg) | P21 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005561_2_1783583621.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005561_2_1783583621.jpeg) | P21 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005561_3_1783583621.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005561_3_1783583621.jpeg) | P21 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005561_4_1783583621.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005561_4_1783583621.jpeg) | P21 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005565_1_1772102983.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005565_1_1772102983.jpeg) | P26 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005572_1_1791356674.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005572_1_1791356674.jpeg) | P33 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005572_2_1791356674.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005572_2_1791356674.jpeg) | P33 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005572_3_1791356674.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005572_3_1791356674.jpeg) | P33 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005572_4_1791356674.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005572_4_1791356674.jpeg) | P33 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005582_1_1778827345.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005582_1_1778827345.jpeg) | P32 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005582_2_1778827345.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005582_2_1778827345.jpeg) | P32 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005582_3_1778827345.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005582_3_1778827345.jpeg) | P32 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005582_4_1778827345.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005582_4_1778827345.jpeg) | P32 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005610_10_1771409060.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005610_10_1771409060.jpeg) | P25 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005610_11_1771409060.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005610_11_1771409060.jpeg) | P25 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005610_12_1771409060.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005610_12_1771409060.jpeg) | P25 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005610_1_1771409059.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005610_1_1771409059.jpeg) | P25 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005610_1_1791527780.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005610_1_1791527780.jpeg) | P25 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005610_1_1791529226.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005610_1_1791529226.jpeg) | P25 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005610_4_1771409060.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005610_4_1771409060.jpeg) | P25 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005610_9_1771409060.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005610_9_1771409060.jpeg) | P25 | HTTP 200 |
| Public media bucket | [/bmmschoolpampady/local/files/contentimgs/ck_1005613_1_1790585605.jpeg](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/files/contentimgs/ck_1005613_1_1790585605.jpeg) | P24 | HTTP 200 |

## Public PDF documents

The sixteen individual issued-certificate links at P47 returned HTTP 200. They are grouped in the table to avoid republishing individual record identifiers. The two admission form pairs with January 19 and January 22 object names were byte-identical in their respective form categories. The two annual reports and other archived or date-labelled files need school verification before selecting a current version.

| Document or entry | URL | Source IDs | Response |
| --- | --- | --- | --- |
| Issued transfer certificates, 16 entries | [Legacy TC archive](https://bmmschoolpampady.co.in/submenudisplay/TC%202019) | P47 | 16 HTTP 200. Individual URLs and contents omitted. |
| No Objection Certificate | [2022-03-18-072925.PDF](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2022-03-18-072925.PDF) | P05 | HTTP 200 |
| Fee-setting norms | [2022-05-27-062907.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2022-05-27-062907.pdf) | P07 | HTTP 200 |
| Application for classes LKG to IX | [2021-01-19-115337.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2021-01-19-115337.pdf) | P17 | HTTP 200 |
| Application for senior secondary class XI | [2021-01-19-115354.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2021-01-19-115354.pdf) | P17 | HTTP 200 |
| Annual Report navigation page | [2026-06-11-153308.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-06-11-153308.pdf) | P20 | HTTP 200 |
| Courses Offered | [2026-07-25-141509.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-07-25-141509.pdf) | P21 | HTTP 200 |
| Application for classes LKG to IX | [2021-01-22-065328.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2021-01-22-065328.pdf) | P27 | HTTP 200 |
| Unlabelled PDF link in Downloads | [2021-01-22-065550.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2021-01-22-065550.pdf) | P27 | HTTP 200 |
| Unlabelled PDF link in Downloads | [2021-01-22-065638.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2021-01-22-065638.pdf) | P27 | HTTP 200 |
| Application for senior secondary class XI | [2021-01-22-065945.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2021-01-22-065945.pdf) | P27 | HTTP 200 |
| Download Now | [2021-01-22-070206.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2021-01-22-070206.pdf) | P27 | HTTP 200 |
| TC Application | [2024-03-05-045230.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2024-03-05-045230.pdf) | P27 | HTTP 200 |
| Affiliation or upgradation | [2023-06-27-052141.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2023-06-27-052141.pdf) | P49 | HTTP 200 |
| Trust registration or renewal | [2022-05-30-061525.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2022-05-30-061525.pdf) | P50 | HTTP 200 |
| Recognition certificate | [2022-09-19-040633.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2022-09-19-040633.pdf) | P51 | HTTP 200 |
| Building safety | [2026-07-09-143941.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-07-09-143941.pdf) | P52 | HTTP 200 |
| Fire safety | [2026-05-11-095220.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-05-11-095220.pdf) | P53 | HTTP 200 |
| Water, health and sanitation | [2026-07-09-144537.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-07-09-144537.pdf) | P54 | HTTP 200 |
| Non-proprietary self affidavit | [2022-05-30-062733.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2022-05-30-062733.pdf) | P55 | HTTP 200 |
| Teachers’ training | [2026-05-11-112938.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-05-11-112938.pdf) | P56 | HTTP 200 |
| School Management Committee | [2022-05-27-074229.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2022-05-27-074229.pdf) | P57 | HTTP 200 |
| Textbook list and declaration | [2026-07-09-144919.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-07-09-144919.pdf) | P58 | HTTP 200 |
| Academic Calendar | [2026-07-09-145412.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-07-09-145412.pdf) | P59 | HTTP 200 |
| Annual Report disclosure page | [2026-07-09-145258.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-07-09-145258.pdf) | P60 | HTTP 200 |
| Faculty list disclosure page | [2026-07-09-151616.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-07-09-151616.pdf) | P61 | HTTP 200 |
| Mandatory Disclosure document | [2022-05-30-111000.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2022-05-30-111000.pdf) | P62 | HTTP 200 |
| TC Format | [2022-05-28-062509.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2022-05-28-062509.pdf) | P63 | HTTP 200 |
| OASIS Report | [2026-07-13-120922.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-07-13-120922.pdf) | P64 | HTTP 200 |
| School Curriculum | [2026-07-10-131807.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2026-07-10-131807.pdf) | P65 | HTTP 200 |
| Self Certification | [2022-05-31-072254.pdf](https://weblaravelpubitems01.s3.ap-south-1.amazonaws.com/bmmschoolpampady/local/images/2022-05-31-072254.pdf) | P66 | HTTP 200 |
| Legacy fitness protocols, linked label says ages 5–18 and the filename says 18–65 | [Legacy PDF URL](https://bmmschoolpampady.co.in/img/Fitness%20Protocols%20for%20Age%2018-65%20Years%20v1%20%28English%29.pdf) | P68 | HTTP 404 |

## Drive resources and linked videos

The Drive table records the visible label and current referring page for every logical target. Source links lead to the public index as published by the school. Recheck actual file visibility and ownership with the school before transferring content. TC year records remain available through the originating index.

| Resource label | Source page or context | Check |
| --- | --- | --- |
| TC 2023 | [P11 Transfer Certificate index](https://bmmschoolpampady.co.in/submenudisplay/TC) | HTTP 200 landing |
| TC 2024 | [P11 Transfer Certificate index](https://bmmschoolpampady.co.in/submenudisplay/TC) | HTTP 200 landing |
| TC 2025 | [P11 Transfer Certificate index](https://bmmschoolpampady.co.in/submenudisplay/TC) | HTTP 200 landing |
| TC 2026 | [P11 Transfer Certificate index](https://bmmschoolpampady.co.in/submenudisplay/TC) | HTTP 200 landing |
| A Journey To Kashmir | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| ADAM AND HIS CAT | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Aspects of Life | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Audio | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Bachpan | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Beloved | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Book | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| BOTTOMLESS | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| DREAM DROPLETS | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Explore With Joy | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Fantasy | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| FROM THE HEART | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Generation Glitch | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| In the Valley | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| INTO THE WILD | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| It's Normal But... | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Living in the world of Dreams | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| MOMENTS OF LIFE | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| My Evergreen Memories | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| My Life in Class 6 A | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Pink Blossom | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Power of Wisdom | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Precious Time | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| The Alley | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| THE PHENOMENAL DUO | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| THE PIXIE DIARRIES | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| THE RISE OF THE GUARDIAN | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| THE TALES OF MY DREAMS | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| The Way To The Good | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Tree of Stories | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| WaterFall | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| World of Love | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| കാവൽ | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| നറുമലരുകൾ | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| മിഴികൾ | [P24 BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1) | HTTP 200 landing |
| Click to view | [P25 Activities](https://bmmschoolpampady.co.in/submenudisplay/activities) | HTTP 200 landing |
| Click to View the details. | [P25 Activities](https://bmmschoolpampady.co.in/submenudisplay/activities) | HTTP 200 landing |
| Investiture Ceremony 2025 As a Video | [P25 Activities](https://bmmschoolpampady.co.in/submenudisplay/activities) | HTTP 200 landing |
| Photos | [P25 Activities](https://bmmschoolpampady.co.in/submenudisplay/activities) | HTTP 200 landing |
| Video | [P25 Activities](https://bmmschoolpampady.co.in/submenudisplay/activities) | HTTP 200 landing |
| 2022-23 | [P28 Magazines](https://bmmschoolpampady.co.in/submenudisplay/MAGAZINE) | HTTP 200 landing |
| 2023-24 | [P28 Magazines](https://bmmschoolpampady.co.in/submenudisplay/MAGAZINE) | HTTP 200 landing |
| 2024-25 | [P28 Magazines](https://bmmschoolpampady.co.in/submenudisplay/MAGAZINE) | HTTP 200 landing |
| 2025-26 | [P28 Magazines](https://bmmschoolpampady.co.in/submenudisplay/MAGAZINE) | HTTP 200 landing |
| Band Display | [P33 Bhavasudha news](https://bmmschoolpampady.co.in/submenudisplay/news3) | HTTP 200 landing |
| Group Song | [P33 Bhavasudha news](https://bmmschoolpampady.co.in/submenudisplay/news3) | HTTP 200 landing |
| Mime | [P33 Bhavasudha news](https://bmmschoolpampady.co.in/submenudisplay/news3) | HTTP 200 landing |
| Oppana | [P33 Bhavasudha news](https://bmmschoolpampady.co.in/submenudisplay/news3) | HTTP 200 landing |

| Video label | Source IDs | Destination |
| --- | --- | --- |
| Click To View Video: | P25 | [YouTube destination](https://www.youtube.com/watch?v=Zi6du9k6oUU) |
| Click To View | P25 | [YouTube destination](https://youtu.be/ErcOrPNUBL8?si=GNO_495qJg-1tCh1) |
| youtube shorts | P25 | [YouTube destination](https://youtube.com/shorts/8cxokWxNmEs?si=6s-rtMZXg-Kp10Uy) |
| Click to View | P25 | [YouTube destination](https://youtube.com/shorts/8iA0NLyoPnI?si=QaSYYVaBhZRCdvB5) |
| For more ……visit BMMSanskrti YouTube channel | P33 | [YouTube destination](https://youtube.com/shorts/-ECZwaG9qEU?si=jQPS-iC-IVwiad-1) |

A malformed Investiture photo destination is captured as P48 in the [page inventory](content-functionality-inventory.md#page-inventory). For photo originals, accessibility descriptions, archive rights and document editions, see the [client requests](client-resource-checklist.md#phase-1-resource-requests).

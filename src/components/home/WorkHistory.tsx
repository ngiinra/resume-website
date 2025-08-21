import WorkRecord from "./workhistory/WorkRecord";
import WorkRecordContextProveider from "../../context/ActiveWorkRecord";

function WorkHistory() {
  return (
    <WorkRecordContextProveider>
      <div className="max-w-7xl mx-auto mt-2">
        <h1 className="font-khodkar header-title my-2">سوابق کاری</h1>
        <div className="mt-10 max-w-3xl mx-auto space-y-1">
          <WorkRecord
            title="کاشناس تست نرم افزار"
            companyName="چارگون 1401-اکنون"
            companyIcon="/pics/Chargoon.png"
            id={1}
          >
            <WorkRecord.Desc>
              کارشناس 1 تست نرم افزار در حوزه نرم افزار های منابع انسانی با بیش
              از 3 سال سابقه کار
              <WorkRecord.PointList>
                <WorkRecord.Point>
                  طراحی و نوشتن تست کیس ها و اجرای دستی تست در محیط آژور
                </WorkRecord.Point>
                <WorkRecord.Point>
                  کد نویسی تست اتومات رگرشن سیستم با زبان Js و ابزارهای Selenium
                  و Mocha
                </WorkRecord.Point>
                <WorkRecord.Point>
                  کار با Git برای مدیریت نسخه و تست اتومات
                </WorkRecord.Point>
                <WorkRecord.Point>
                  کد ریویو PR های تست اتومات بیش از 20 کارشناس تست
                </WorkRecord.Point>
                <WorkRecord.Point>
                  تست عملکردی سیستم در سطح سیستم بصورت black box و بدون اطلاع از
                  کد
                </WorkRecord.Point>
                <WorkRecord.Point>
                  انجام تست های عملکردی بلک باکس فیچرها، تست های تصادفی،
                  integression, regression و ...
                </WorkRecord.Point>
                <WorkRecord.Point>
                  تست UI نرم افزار بر اساس طرح های ارائه شده توسط تیم دیزاین{" "}
                </WorkRecord.Point>
                <WorkRecord.Point>
                  منتورینگ و تعلیم کارشناسان تست جونیور{" "}
                </WorkRecord.Point>
                <WorkRecord.Point>
                  کار در محیط اجایل بصورت تیمی، هیبرید و شرکت در انواع جلسات
                  daily , planing, grooming, pocker, همفکری و ...
                </WorkRecord.Point>
              </WorkRecord.PointList>
            </WorkRecord.Desc>
          </WorkRecord>
          <WorkRecord
            title="کارآموز طراحی سایت"
            companyName="فناوری کیش 1400"
            companyIcon="/pics/new-projects-bg.svg"
            id={2}
          >
            <WorkRecord.Desc>
              کاراموز طراحی سایت با زبان PHP و برگذاری کلاس آموزشی زبان PHP
              <WorkRecord.PointList>
                <WorkRecord.Point>توسعه بک اند با PHP خام</WorkRecord.Point>
                <WorkRecord.Point>
                  کار با MySql و نوشتن انواع کوئری برای سایت فروشگاهی
                </WorkRecord.Point>
                <WorkRecord.Point>
                  طراحی رابط کاربری با زبان های HTML, Css و جاوا اسکریپت{" "}
                </WorkRecord.Point>
                <WorkRecord.Point>
                  کار با Bootstrap و slick slider{" "}
                </WorkRecord.Point>
              </WorkRecord.PointList>
            </WorkRecord.Desc>
          </WorkRecord>
        </div>
      </div>
    </WorkRecordContextProveider>
  );
}

export default WorkHistory;

import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import HeaderAR from "../../headerAR/headerar";
import FooterAR from "../../footerAR/footerar";
import './armotorinsurance.scss';

const ARMotorInsurance = () => {

  useEffect(() => {
    const handleContextmenu = e => {
        e.preventDefault()
    }
    document.addEventListener('contextmenu', handleContextmenu)
    return function cleanup() {
        document.removeEventListener('contextmenu', handleContextmenu)
    }
  
  },[])

  const [tabsList, setTabsList] = useState([{ text: "Travel Insurance", url: "travel-insurance" }, { text: "Life Insurance", url: "life-insurance" }])
  const [tab, setTab] = useState(0)

  return (
    <div class="main-fluid">
      <HeaderAR />
      {/* DESK TOP AND TABS SECTION STARTS HERE */}
      {/* <div class="d-none d-md-block"> */}
      <div className="dsk-tab-btn-viewmode-ar">
        <div class="motorinsu-tab-imagebannermain-ar">
          <div class="motorinsu-banner-con-ar">
            <div class="motorinsutab-banne-sec-ar">
              <h1 class="motorinsu-banner-heading-ar">التأمين الشخصي </h1>
              {/* TAB BUTTON SECTION STARTS HERE */}
              <div class="motorinsu-tab-btn-ar">
                <div class="motorinsu-tab-btn-item-active-ar" onClick={() => window.location.href = "motor-insurance-ar"}>التأمين على السيارات</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "travel-insurance-ar"}>التأمين أثناء السفر</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "personal-accident-ar"}>تأمين الحوادث الشخصية</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "relocation-insurance-ar"}>التأمين علي الانتقال</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "health-insurance-ar"}>التأمين الصحي</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "art-insurance-ar"}>التأمين الفني</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "golf-insurance-ar"}>التأمين على الجولف</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "housemaid-insurance-ar"}>تأمين العمالة المنزلية</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "yacht-insurance-ar"}>التأمين على اليخوت</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "home-insurance-ar"}>التأمين على المنازل</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "life-insurance-ar"}>التأمين على الحياة</div>
              </div>
              {/* TAB BUTTON SECTION ENDS HERE */}
            </div>
          </div>
        </div>
        <div class="motorinsu-banner-con-ar">
          <div class="motorinsu-bdy-ar">
            <div class="motorinsu-dflex-ar">
              {/* LEFT SIDE IMAGE SECTION STARTS HERE */}
              <div class="motorinsu-dlex-rgt-en">
                <img src={process.env.PUBLIC_URL + "/personalinsurance_images/tab_images/motor_insurance_ar.png"} alt="التأمين على السيارات" />
              </div>
              {/* LEFT SIDE IMAGE SECTION ENDS HERE */}
              {/* RIGHT SIDE IMAGE SECTION STARTS HERE */}
              <div class="motorinsu-dlex-lft-ar">
                <h2 class="pagetitle-ar">التأمين على السيارات</h2>
                <p class="pg-txt-con-ar">أتفكِّر في شراء سيارة للمرّة الأولى، أم أنكَ لا زِلتَ راضيًا عن سيارتك الحالية وتودّ حمايتها بعمل بوليصة تأمين؟</p>

                <p class="pg-txt-con-ar">توفّر لكَ كيمجي رامداس لخدمات التأمين العديد من خدمات التأمين على السيارات، كما تقدّم بعض الميزات الفريدة من نوعها لبوليصات التأمين على السيارات. تشمل تلك الميزات الاختيار بين التغطية التأمينية الشاملة أو بوليصة التأمين للغير. إذا كنت تمتلك مركبة ذات قيمة عالية، فتساعدك كيمجي رامداس لخدمات التأمين في وضع خطة تأمينية مُصمَّمة خصيصًا، لتلاءم جميع احتياجاتك. تُتاح جميع تلك الخطط بأسعار معقولة بالإضافة إلى خدمات مضمونة ذات</p>

                <p class="pg-txt-con-ar">جودة عالية. تقدم كيمجي رامداس لخدمات التأمين الخدمات ذات القيمة المُضافة التالية</p>

                <div class="motorinsu-keyfeatures-ar">
                  <div class="motorinsu-keyfeatures-item-ar">خدمات التوصيل إلى باب المنزل – يمكن إعداد بوليصة التأمين للعملاء وتوصيلها حتى باب منزلك</div>
                  <div class="motorinsu-keyfeatures-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                  <div class="motorinsu-keyfeatures-item-ar">أسعار مخفضة شاملة لأساطيل السيارات الكبيرة</div>
                  <div class="motorinsu-keyfeatures-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                  <div class="motorinsu-keyfeatures-item-ar">خدمات الاستقبال المُميز في مرائبنا المفضلة للإصلاح</div>
                  <div class="motorinsu-keyfeatures-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                  <div class="motorinsu-keyfeatures-item-ar">كوبونات خصم لغسيل المركبات وصيانتها من خلال مرائب شبكتنا (اختياري)</div>
                  <div class="motorinsu-keyfeatures-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                </div>

              </div>
              {/* RIGHT SIDE IMAGE SECTION ENDS HERE */}
            </div>
            <div class="motorinsu-kft-ar">
              <div class="motorinsu-kft-item-ar">توافر مركبات بديلة للاحتياجات الطارئة بمقابل مادي (بمقابل مادي)</div>
              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">مدير خدمات متخصص للمساعدة في توثيق المطالبات، وتسجيلها حتى الفصل فيها</div>
              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">نحن وسيط التأمين الوحيد الذي يوفّر مرائب سيارات داخلية والمرخصة من قبل العديد من شركات التأمين المرموقة في سلطنة عمان. يمكننا تقديم خدمات إصلاح عالية الجودة وسريعة لسيارتك. (مرآب مصنّف؛ ومعتمد من قِبل شرطة عمان السلطانية؛ ومن قِبل الجهة المسؤولة؛ ومركبات زارة الدفاع)</div>
              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            </div>

            <p class="pg-txt-con-ar">فضلًا عن تخصصنا في تصميم المنتجات المُعَدّة خصيصًا للمركبات ذات القيمة العالية، على سبيل المثال فيراري وأستون مارتن وبنتلي ورويس، إلخ، وشاحنات وناقلات وحافلات وسيارات صالون وسيارات الدفع الرباعي وأنواع خاصة أخرى من المركبات</p>

            <p class="pg-txt-con-ar">نحن نتحمل مسؤولية الفصل في المطالبات تحمُّلًا كاملًا، بدايةً من التنبيه بالمُطالبة، وحتى تسليم السيارة من المرائب</p>

            <h3 class="motorinsu-page-sbu-title-ar">التغطية الرئيسية/ التأمين على السيارات</h3>

            <p class="motorinsu-txt-con-ar">المزايا الرئيسية للتغطية التأمينية على المركبات وما تشمله</p>
            <br />
            {/* QUESTION SECTION STARTS HERE */}
            <div class="motorinsu-kft-ar">
              <div class="motorinsu-kft-item-ar">التغطية التأمينية الشاملة أو التغطية التأمينية تجاه الغير</div>

              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">تغطية الأضرار التي تلحق بالغير - الأضرار التي تلحق بالممتلكات والإصابات الجسدية</div>

              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">الأضرار التي تلحق بالمركبة المؤمن عليها بسبب مخاطر مُعينة كحوادث الطرق والاصطدام والانقلاب والسرقة والإضرار المُتعمَّد والإشتعال والانفجار والكوارث الطبيعية</div>

              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">تغطية الحوادث الشخصية</div>

              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">توفير خدمة المساعدة على الطريق</div>

              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">خيارات إصلاح المركبة بالوكالة</div>

              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">تغطية قطع الغيار الهالكة</div>

              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">تغطية ما يلحق بالمركبة بفعل لطرق الوعرة</div>

              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-ar">تغطية التكاليف الطبية</div>
              <div class="motorinsu-kft-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            </div>
            {/* QUESTION SECTION ENDS HERE */}

            <h3 class="motorinsu-whykrinsu-title-ar">ما الذي يُميز شركة كيمجي رامداس لخدمات التأمين عن غيرها؟</h3>
            <div class="clearfix"></div>
            
            <div class="motorinsu-pins-list-ar">
              <div class="motorinsu-lt-two-ar">خدمات المطالبات الفورية <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
              <div class="motorinsu-lt-one-ar">أقل الأسعار <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
              <div class="motorinsu-lt-two-ar">أفضل ممارسات صناعة التأمين <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
              <div class="motorinsu-lt-one-ar">مقارنات عروض أسعار واسعة <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
            </div>
            {/* ask for quotes button starts here */}
            <div className="askquto-btn-sec-ar">
                    <a href="/omanbr/contactus" className="askquto-btn-ar">للإستفسار </a>
                  </div>
            {/* ask for quotes button starts here */}
          </div>
        </div>
      </div>
      {/* DESK TOP AND TABS SECTION ENDS HERE */}

      {/* TAB-VIEW AND TABS SECTION STARTS HERE */}
      <div className="tab-btn-viewmode-ar">
        <div class="motorinsu-tab-imagebannermain-ar">
          <div class="motorinsu-banner-con-ar">
            <div class="motorinsutab-banne-sec-ar">
              <h1 class="motorinsu-banner-heading-ar">التأمين الشخصي </h1>
              {/* TAB BUTTON SECTION STARTS HERE */}
              <div class="motorinsu-tab-btn-ar">
              <div class="motorinsu-tab-btn-item-active-ar" onClick={() => window.location.href = "motor-insurance-ar"}>التأمين على السيارات</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "travel-insurance-ar"}>التأمين أثناء السفر</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "personal-accident-ar"}>تأمين الحوادث الشخصية</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "relocation-insurance-ar"}>التأمين علي الانتقال</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "health-insurance-ar"}>التأمين الصحي</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "art-insurance-ar"}>التأمين الفني</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "golf-insurance-ar"}>التأمين على الجولف</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "housemaid-insurance-ar"}>تأمين العمالة المنزلية</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "yacht-insurance-ar"}>التأمين على اليخوت</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "home-insurance-ar"}>التأمين على المنازل</div>
                <div class="motorinsu-tab-btn-item-ar" onClick={() => window.location.href = "life-insurance-ar"}>التأمين على الحياة</div>
              </div>
              {/* TAB BUTTON SECTION ENDS HERE */}
            </div>
          </div>
        </div>
        <div class="motorinsu-banner-con-ar">
          <div className="tab-imgtxt-ar">
                <h2>التأمين على السيارات</h2>
            <div className="tabs-cont-ar">
              <img className="rgt-img-ar" src={process.env.PUBLIC_URL + "/personalinsurance_images/tab_images/motor_insurance_ar.png"} alt="motor insurance" />
              <p>أتفكِّر في شراء سيارة للمرّة الأولى، أم أنكَ لا زِلتَ راضيًا عن سيارتك الحالية وتودّ حمايتها بعمل بوليصة تأمين؟</p>
            <p>توفّر لكَ كيمجي رامداس لخدمات التأمين العديد من خدمات التأمين على السيارات، كما تقدّم بعض الميزات الفريدة من نوعها لبوليصات التأمين على السيارات. تشمل تلك الميزات الاختيار بين التغطية التأمينية الشاملة أو بوليصة التأمين للغير. إذا كنت تمتلك مركبة ذات قيمة عالية، فتساعدك كيمجي رامداس لخدمات التأمين في وضع خطة تأمينية مُصمَّمة خصيصًا، لتلاءم جميع احتياجاتك. تُتاح جميع تلك الخطط بأسعار معقولة بالإضافة إلى خدمات مضمونة ذات</p>
            <p>جودة عالية. تقدم كيمجي رامداس لخدمات التأمين الخدمات ذات القيمة المُضافة التالية</p>

            <div class="tabkyfet-ar">
              <div class="tabkeyfet-txt-ar">خدمات التوصيل إلى باب المنزل – يمكن إعداد بوليصة التأمين للعملاء وتوصيلها حتى باب منزلك</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">أسعار مخفضة شاملة لأساطيل السيارات الكبيرة</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">خدمات الاستقبال المُميز في مرائبنا المفضلة للإصلاح</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">كوبونات خصم لغسيل المركبات وصيانتها من خلال مرائب شبكتنا (اختياري)</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">توافر مركبات بديلة للاحتياجات الطارئة بمقابل مادي (بمقابل مادي)</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">مدير خدمات متخصص للمساعدة في توثيق المطالبات، وتسجيلها حتى الفصل فيها</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">نحن وسيط التأمين الوحيد الذي يوفّر مرائب سيارات داخلية والمرخصة من قبل العديد من شركات التأمين المرموقة في سلطنة عمان. يمكننا تقديم خدمات إصلاح عالية الجودة وسريعة لسيارتك (مرآب مصنّف؛ ومعتمد من قِبل شرطة عمان السلطانية؛ ومن قِبل الجهة المسؤولة؛ ومركبات زارة الدفاع)</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            </div>

            <p>فضلًا عن تخصصنا في تصميم المنتجات المُعَدّة خصيصًا للمركبات ذات القيمة العالية، على سبيل المثال فيراري وأستون مارتن وبنتلي ورويس، إلخ، وشاحنات وناقلات وحافلات وسيارات صالون وسيارات الدفع الرباعي وأنواع خاصة أخرى من المركبات</p>

            <p>نحن نتحمل مسؤولية الفصل في المطالبات تحمُّلًا كاملًا، بدايةً من التنبيه بالمُطالبة، وحتى تسليم السيارة من المرائب</p>

            <h3 class="motorinsu-page-sbu-title-ar">التغطية الرئيسية/ التأمين على السيارات</h3>

            <p>المزايا الرئيسية للتغطية التأمينية على المركبات وما تشمله</p>

            <div class="tabkyfet-ar">
              <div class="tabkeyfet-txt-ar">التغطية التأمينية الشاملة أو التغطية التأمينية تجاه الغير</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">Cover for third party damages - property damages & bodily injury</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">الأضرار التي تلحق بالمركبة المؤمن عليها بسبب مخاطر مُعينة كحوادث الطرق والاصطدام والانقلاب والسرقة والإضرار المُتعمَّد والإشتعال والانفجار والكوارث الطبيعية</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">تغطية الحوادث الشخصية</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">توفير خدمة المساعدة على الطريق</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">خيارات إصلاح المركبة بالوكالة</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">تغطية قطع الغيار الهالكة</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">تغطية ما يلحق بالمركبة بفعل لطرق الوعرة</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-ar">تغطية التكاليف الطبية</div>
              <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            </div>
            
            <h3 class="tab-whykrinsu-title-ar">ما الذي يُميز شركة كيمجي رامداس لخدمات التأمين عن غيرها؟</h3>
            
            <div class="tab-whykrinsu-pins-list-ar">
              <div class="tab-whykrinsu-pinlft-two-ar">خدمات المطالبات الفورية <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
              <div class="tab-whykrinsu-pinlft-one-ar">أقل الأسعار <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
              <div class="tab-whykrinsu-pinlft-two-ar">أفضل ممارسات صناعة التأمين <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
              <div class="tab-whykrinsu-pinlft-one-ar">مقارنات عروض أسعار واسعة <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
            </div>

            {/* ask for quotes button starts here */}
            <div className="askquto-btn-sec-ar">
              <a href="/omanbr/contactus" className="askquto-btn-ar">للإستفسار </a>
            </div>
            {/* ask for quotes button starts here */}

            </div>
          </div>
          
        </div>
      </div>
      {/* TAB-VIEW AND TABS SECTION ENDS HERE */}

      {/* MOBILE PAGE STARTS HERE */}
      <div class="motorinsu-tab-imagebannermain-ar hidden-desktop hidden-md-device hidden-lg">
        <div class="dropdown-sec">
          <select class="form-select" onChange={(e) => window.location.href = e.target.value}>
            <option value={"motor-insurance-ar"} selected class="active">التأمين على السيارات</option>
            <option value={"travel-insurance-ar"}>التأمين أثناء السفر</option>
            <option value={"personal-accident-ar"}>تأمين الحوادث الشخصية</option>
            <option value={"relocation-insurance-ar"}>التأمين علي الانتقال</option>
            <option value={"health-insurance-ar"}>التأمين الصحي</option>
            <option value={"art-insurance-ar"}>التأمين الفني</option>
            <option value={"golf-insurance-ar"}>التأمين على الجولف</option>
            <option value={"housemaid-insurance-ar"}>تأمين العمالة المنزلية</option>
            <option value={"home-insurance-ar"}>التأمين على المنازل</option>
            <option value={"yacht-insurance-ar"}>التأمين على اليخوت</option>
            <option value={"life-insurance-ar"}>التأمين على الحياة</option>
          </select>
        </div>
        <div class="motorinsu-mob-main-ar">
          <h1 class="motorinsu-banner-heading-ar">التأمين على السيارات</h1>
          <div class="motorinsu-mob-img-ar">
            <img src={process.env.PUBLIC_URL + "/personalinsurance_images/tab_images/motor_insurance_ar.png"} alt="motor insurance" />
          </div>
          <p class="motorinsu-mob-txt-ar">أتفكِّر في شراء سيارة للمرّة الأولى، أم أنكَ لا زِلتَ راضيًا عن سيارتك الحالية وتودّ حمايتها بعمل بوليصة تأمين؟</p>

          <p class="motorinsu-mob-txt-ar">توفّر لكَ كيمجي رامداس لخدمات التأمين العديد من خدمات التأمين على السيارات، كما تقدّم بعض الميزات الفريدة من نوعها لبوليصات التأمين على السيارات. تشمل تلك الميزات الاختيار بين التغطية التأمينية الشاملة أو بوليصة التأمين للغير. إذا كنت تمتلك مركبة ذات قيمة عالية، فتساعدك كيمجي رامداس لخدمات التأمين في وضع خطة تأمينية مُصمَّمة خصيصًا، لتلاءم جميع احتياجاتك. تُتاح جميع تلك الخطط بأسعار معقولة بالإضافة إلى خدمات مضمونة ذات</p>

          <p class="motorinsu-mob-txt-ar">جودة عالية. تقدم كيمجي رامداس لخدمات التأمين الخدمات ذات القيمة المُضافة التالية</p>

          <div class="motorinsu-mob-keyfeatures-ar">
            <div class="motorinsu-mob-keyfeatures-q-ar">خدمات التوصيل إلى باب المنزل – يمكن إعداد بوليصة التأمين للعملاء وتوصيلها حتى باب منزلك</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">أسعار مخفضة شاملة لأساطيل السيارات الكبيرة</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">خدمات الاستقبال المُميز في مرائبنا المفضلة للإصلاح</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">كوبونات خصم لغسيل المركبات وصيانتها من خلال مرائب شبكتنا (اختياري)</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">توافر مركبات بديلة للاحتياجات الطارئة بمقابل مادي (بمقابل مادي)</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">مدير خدمات متخصص للمساعدة في توثيق المطالبات، وتسجيلها حتى الفصل فيها</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">نحن وسيط التأمين الوحيد الذي يوفّر مرائب سيارات داخلية والمرخصة من قبل العديد من شركات التأمين المرموقة في سلطنة عمان. يمكننا تقديم خدمات إصلاح عالية الجودة وسريعة لسيارتك. (مرآب مصنّف؛ ومعتمد من قِبل شرطة عمان السلطانية؛ ومن قِبل الجهة المسؤولة؛ ومركبات زارة الدفاع)</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
          </div>

          <p class="motorinsu-mob-txt-ar">فضلًا عن تخصصنا في تصميم المنتجات المُعَدّة خصيصًا للمركبات ذات القيمة العالية، على سبيل المثال فيراري وأستون مارتن وبنتلي ورويس، إلخ، وشاحنات وناقلات وحافلات وسيارات صالون وسيارات الدفع الرباعي وأنواع خاصة أخرى من المركبات</p>

          <p class="motorinsu-mob-txt-ar">نحن نتحمل مسؤولية الفصل في المطالبات تحمُّلًا كاملًا، بدايةً من التنبيه بالمُطالبة، وحتى تسليم السيارة من المرائب</p>

          <h3 class="motorinsu-subtitle-ar">التغطية الرئيسية/ التأمين على السيارات</h3>

          <p class="motorinsu-mob-txt-ar">المزايا الرئيسية للتغطية التأمينية على المركبات وما تشمله</p>

          {/* QUESTION SECTION STARTS HERE */}
          <div class="motorinsu-mob-keyfeatures-ar">
            <div class="motorinsu-mob-keyfeatures-q-ar">التغطية التأمينية الشاملة أو التغطية التأمينية تجاه الغير</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">تغطية الأضرار التي تلحق بالغير - الأضرار التي تلحق بالممتلكات والإصابات الجسدية</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">الأضرار التي تلحق بالمركبة المؤمن عليها بسبب مخاطر مُعينة كحوادث الطرق والاصطدام والانقلاب والسرقة والإضرار المُتعمَّد والإشتعال والانفجار والكوارث الطبيعية</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">تغطية الحوادث الشخصية</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">توفير خدمة المساعدة على الطريق</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">خيارات إصلاح المركبة بالوكالة</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">تغطية قطع الغيار الهالكة</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">تغطية ما يلحق بالمركبة بفعل لطرق الوعرة</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-ar">تغطية التكاليف الطبية</div>
            <div class="motorinsu-mob-keyfeatures-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
          </div>
          {/* QUESTION SECTION ENDS HERE */}
          
          <h3 class="motorinsu-whykrinsu-mob-title-ar">ما الذي يُميز شركة كيمجي رامداس لخدمات التأمين عن غيرها؟</h3>
          
          <div class="motorinsu-mob-whykrlist-ar">
            <div class="motorinsu-mob-whykrlist-item-ar">أقل الأسعار <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
            <div class="motorinsu-mob-whykrlist-item-ar">خدمات المطالبات الفورية <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
            <div class="motorinsu-mob-whykrlist-item-ar">مقارنات عروض أسعار واسعة <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
            <div class="motorinsu-mob-whykrlist-item-ar">أفضل ممارسات صناعة التأمين <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
          </div>

          {/* ask for quotes button starts here */}
          <div className="askquto-btn-sec-ar">
                    <a href="/omanbr/contactus" className="askquto-btn-ar">للإستفسار </a>
                  </div>
            {/* ask for quotes button starts here */}
        </div>
      </div>
      {/* MOBILE PAGE ENDS HERE */}

      {/* FOOTER SECTION STARTS HERE */}
      <FooterAR />
      {/* FOOTER SECTION ENDS HERE */}
    </div>
  );
}

export default ARMotorInsurance;
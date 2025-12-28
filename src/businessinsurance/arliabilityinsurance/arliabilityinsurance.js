import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import HeaderAR from "../../headerAR/headerar";
import FooterAR from "../../footerAR/footerar";
import './arliabilityinsurance.scss';

const ARLiabilityInsurance = () => {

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
      <div class="dsk-tab-btn-viewmode-ar">
        <div class="liabilityinsu-tab-imagebannermain-ar">
          <div class="liabilityinsu-banner-con-ar">
            <div class="liabilityinsutab-banne-sec-ar">
              <h1 class="liabilityinsu-banner-heading-ar">تأمين الأعمال </h1>
              {/* TAB BUTTON SECTION STARTS HERE */}
              <div class="liabilityinsu-tab-btn-ar">
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "property-insurance-ar"}>تأمين الممتلكات</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "project-insurance-ar"}>تأمين المشاريع </div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "terrorism-and-political-risk-insurance-ar"}>التأمين ضد الإرهاب والمخاطر السياسية </div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "motor-fleet-insurance-ar"}>تأمين أسطول المركبات</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "group-health-insurance-ar"}>التأمين الصحي الجماعي</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "group-life-insurance-ar"}>التأمين الجماعي على الحياة</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "fidelity-guarantee-insurance-ar"}>تأمين ضد حالات خيانة الأمانة</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "burglary-insurance-ar"}>التأمين ضد السرقة</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "workmen-compensation-insurance-ar"}>تأمين لتعويض العمال</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "group-personal-accident-insurance-ar"}>التأمين الجماعي ضد الحوادث الشخصية</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "cyber-crime-insurance-ar"}>التأمين ضد الجرائم الإلكترونية</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "jewellers-block-insurance-ar"}>التأمين على المجوهرات</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "stock-throughput-insurance-ar"}>تأمين صافي المخزون</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "hauliers-full-value-cargo-insurance-ar"}>تأمين كامل القيمة بالنسبة للبضائع الخاصة بالمتعهدين بالنقل</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "speciality-risk-event-insurance-ar"}>مخاطر التخصص / التأمين أثناء الفعاليات</div>
                <div class="liabilityinsu-tab-btn-item-active-ar" onClick={() => window.location.href = "liability-insurance-ar"}>التأمين عن المسؤولية</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "marine-insurance-ar"}>التأمين البحري</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "energy-insurance-ar"}>التأمين على الطاقة</div>
              </div>
              {/* TAB BUTTON SECTION ENDS HERE */}
            </div>
          </div>
        </div>
        <div class="liabilityinsu-banner-con-ar">
          <div class="liabilityinsu-bdy-ar">
            <div class="liabilityinsu-dflex-ar">
              {/* LEFT SIDE IMAGE SECTION STARTS HERE */}
              <div class="liabilityinsu-dlex-rgt-ar">
                <img src={process.env.PUBLIC_URL + "/businessinsurance_images/tab_images/liability_insurance_ar.png"} alt="التأمين عن المسؤولية" />
              </div>
              {/* LEFT SIDE IMAGE SECTION ENDS HERE */}
              {/* RIGHT SIDE IMAGE SECTION STARTS HERE */}
              <div class="liabilityinsu-dlex-lft-ar">
                <h2 class="pagetitle-ar">التأمين عن المسؤولية</h2>

                <p class="pg-txt-con-ar">تنشأ التعرضات الحديثة لتأمين مسؤولية الأعمال من عدة مصادر: من أطراف ثالثة، من المنتجات، من البيئة، من المخاطر الناشئة. إنها تتزايد في الحجم وتعقيد التفاصيل، لكنها تظل متشابهة في بُعد واحد حاسم - طبيعتها طويلة الأجل</p>

                <p class="pg-txt-con-ar">تواجه الشركات الكبرى مخاطر المسؤولية التجارية عبر مواقع متعددة في جميع أنحاء العالم تحتاج إلى شريك موثوق طويل الأجل مع امتداد عالمي</p>

                <p class="pg-txt-con-ar">
                تقدم شركة شركة كيمجي رامداس لخدمات التأمين التي تعد أيضًا شركاء شبكة عالمية لشركة  ويليس تاورز واتسون في عمان الخدمات المالية</p>

                <p class="liabilityinsu-mob-txt-ar">نحن نواجه هذا التحدي من خلال فريق من الخبراء من شركات التأمين والمتخصصين في المطالبات واستشارات المخاطر (بما في ذلك المحامين والمهندسين والعلماء والمتخصصين في الصناعة) مدعومين بقدرة كبيرة لمواجهة أكبر تحديات تأمين المسؤولية التجارية، المضمنة في شبكة خدمة في أكثر من 160 دولة حول العالم</p>

                <h3 class="liabilityinsu-page-sbu-title-ar">التغطية الرئيسية/ تأمين المسؤولية</h3>

              </div>
              {/* RIGHT SIDE IMAGE SECTION ENDS HERE */}
            </div>

            <p class="liabilityinsu-txt-con-ar">نظرة عامة على مخاطر تأمين مسؤولية الشركات كما يلي</p>

            <div class="liabilityinsu-pins-list-dsk-ar">
              <div class="liabilityinsu-pins-list-dsk-item-ar">تأمين المسؤولية العامة - تغطية المسؤولية الناشئة عن عمليات المؤمن له أو مبانيه تجاه الغير</div>

              <div class="liabilityinsu-pins-list-dsk-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
              <div class="liabilityinsu-pins-list-dsk-item-ar">تأمين مسؤولية المنتجات - تغطية الأضرار التي تلحق بالممتلكات أو الإصابات الجسدية الناجمة عن منتجات المؤمن له أو العمل المنجز</div>

              <div class="liabilityinsu-pins-list-dsk-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
              <div class="liabilityinsu-pins-list-dsk-item-ar">المسؤولية عن الأضرار البيئية - مطالبات التلوث الناجم عن أنشطة المؤمن له</div>

              <div class="liabilityinsu-pins-list-dsk-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
              <div class="liabilityinsu-pins-list-dsk-item-ar">حلول إدارة الأزمات - حلول تأمين إدارة الأزمات واسعة النطاق التي تشمل تلوث المنتجات وتأمين سحب المنتجات بالإضافة إلى تغطية أعمال الإرهاب والعنف السياسي بالتأمين</div>
              <div class="liabilityinsu-pins-list-dsk-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
              <div class="liabilityinsu-pins-list-dsk-item-ar">تأمين التجارب السريرية - يغطي المسؤولية القانونية للرعاة (شركات الأدوية) والمحققين (الأطباء والمستشفيات ومؤسسات البحوث السريرية) الناشئة عن التجارب السريرية</div>

              <div class="liabilityinsu-pins-list-dsk-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
              <div class="liabilityinsu-pins-list-dsk-item-ar">مسؤولية صاحب العمل / تأمين المديرين والموظفين - تغطية مسؤولية صاحب العمل عن حوادث العمل / أمراض الموظفين. حلول مسؤولية المديرين والموظفين</div>

              <div class="liabilityinsu-pins-list-dsk-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
              <div class="liabilityinsu-pins-list-dsk-item-ar">تأمين مسؤولية تكنولوجيا المعلومات - يحمي من التعرض للمسؤولية الناشئة على أساس الخسارة المالية البحتة: على سبيل المثال، التعدي على حقوق الخصوصية، والنقل غير المقصود لفيروسات الكمبيوتر، والعبث و "التهديدات الإلكترونية" الأخرى</div>
              <div class="liabilityinsu-pins-list-dsk-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
              <div class="liabilityinsu-pins-list-dsk-item-ar">تأمين مسؤولية الإدارة - يتم تغطيته من خلال خدمات الخطوط المالية لدينا، بما في ذلك تأمين أعضاء مجلس الإدارة والموظفين والتأمين ضد المسؤولية المهنية</div>
              <div class="liabilityinsu-pins-list-dsk-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
              <div class="liabilityinsu-pins-list-dsk-item-ar">مسؤولية الطيران والفضاء - يتم تغطيتها من خلال فرق تأمين الطيران لدينا لشركات الطيران وصناعة الطيران. تغطية الأضرار المادية والمسؤولية للمصنعين والموردين وكذلك للمطارات والمطارات ومعيدي الوقود ومقدمي الخدمات المرتبطين بها 

</div>
              <div class="liabilityinsu-pins-list-dsk-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
            </div>
            <h3 class="liabilityinsu-whykrinsu-title-ar">ما الذي يُميز شركة كيمجي رامداس لخدمات التأمين عن غيرها؟</h3>
            <div class="clearfix"></div>

            <div class="liabilityinsu-pins-list-lft-ar">
              <div class="liabilityinsu-lt-two-lft-ar">خدمات المطالبات الفورية <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
              <div class="liabilityinsu-lt-one-lft-ar">أقل الأسعار <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
              <div class="liabilityinsu-lt-two-lft-ar">أفضل ممارسات صناعة التأمين <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
              <div class="liabilityinsu-lt-one-lft-ar">مقارنات عروض أسعار واسعة <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
            </div>
          
          {/* ask for quotes button starts here */}
            <div className="askquto-btn-sec-ar">
              <a href="/omanbr/contactus" className="askquto-btn-ar">للإستفسار</a>
            </div>
            {/* ask for quotes button starts here */}
            
          </div>
        </div>
      </div>
      {/* DESK TOP AND TABS SECTION ENDS HERE */}

      {/* TAB-VIEW AND TABS SECTION STARTS HERE */}
      <div className="tab-btn-viewmode-ar">
        <div class="liabilityinsu-tab-imagebannermain-ar">
          <div class="liabilityinsu-banner-con-ar">
            <div class="liabilityinsutab-banne-sec-ar">
              <h1 class="liabilityinsu-banner-heading-ar">تأمين الأعمال </h1>
              {/* TAB BUTTON SECTION STARTS HERE */}
              <div class="liabilityinsu-tab-btn-ar">
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "property-insurance-ar"}>تأمين الممتلكات</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "project-insurance-ar"}>تأمين المشاريع </div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "terrorism-and-political-risk-insurance-ar"}>التأمين ضد الإرهاب والمخاطر السياسية </div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "motor-fleet-insurance-ar"}>تأمين أسطول المركبات</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "group-health-insurance-ar"}>التأمين الصحي الجماعي</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "group-life-insurance-ar"}>التأمين الجماعي على الحياة</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "fidelity-guarantee-insurance-ar"}>تأمين ضد حالات خيانة الأمانة</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "burglary-insurance-ar"}>التأمين ضد السرقة</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "workmen-compensation-insurance-ar"}>تأمين لتعويض العمال</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "group-personal-accident-insurance-ar"}>التأمين الجماعي ضد الحوادث الشخصية</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "cyber-crime-insurance-ar"}>التأمين ضد الجرائم الإلكترونية</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "jewellers-block-insurance-ar"}>التأمين على المجوهرات</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "stock-throughput-insurance-ar"}>تأمين صافي المخزون</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "hauliers-full-value-cargo-insurance-ar"}>تأمين كامل القيمة بالنسبة للبضائع الخاصة بالمتعهدين بالنقل</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "speciality-risk-event-insurance-ar"}>مخاطر التخصص / التأمين أثناء الفعاليات</div>
                <div class="liabilityinsu-tab-btn-item-active-ar" onClick={() => window.location.href = "liability-insurance-ar"}>التأمين عن المسؤولية</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "marine-insurance-ar"}>التأمين البحري</div>
                <div class="liabilityinsu-tab-btn-item-ar" onClick={() => window.location.href = "energy-insurance-ar"}>التأمين على الطاقة</div>
              </div>
              {/* TAB BUTTON SECTION ENDS HERE */}
            </div>
          </div>
        </div>
        <div class="liabilityinsu-banner-con-ar">
          <div className="tab-imgtxt-ar">
            <h2>التأمين عن المسؤولية</h2>
            <div className="tabs-cont-ar">
              <img className="rgt-img-ar" src={process.env.PUBLIC_URL + "/businessinsurance_images/tab_images/liability_insurance_ar.png"} alt="التأمين عن المسؤولية" />

              <p>تنشأ التعرضات الحديثة لتأمين مسؤولية الأعمال من عدة مصادر: من أطراف ثالثة، من المنتجات، من البيئة، من المخاطر الناشئة. إنها تتزايد في الحجم وتعقيد التفاصيل، لكنها تظل متشابهة في بُعد واحد حاسم - طبيعتها طويلة الأجل</p>

              <p>تواجه الشركات الكبرى مخاطر المسؤولية التجارية عبر مواقع متعددة في جميع أنحاء العالم تحتاج إلى شريك موثوق طويل الأجل مع امتداد عالمي</p>

              <p>تقدم شركة شركة كيمجي رامداس لخدمات التأمين التي تعد أيضًا شركاء شبكة عالمية لشركة  ويليس تاورز واتسون في عمان الخدمات المالية</p>

              <p>نحن نواجه هذا التحدي من خلال فريق من الخبراء من شركات التأمين والمتخصصين في المطالبات واستشارات المخاطر (بما في ذلك المحامين والمهندسين والعلماء والمتخصصين في الصناعة) مدعومين بقدرة كبيرة لمواجهة أكبر تحديات تأمين المسؤولية التجارية، المضمنة في شبكة خدمة في أكثر من 160 دولة حول العالم</p>

              <h3 class="tab-sub-title-ar">التغطية الرئيسية/ تأمين المسؤولية</h3>
              <p>نظرة عامة على مخاطر تأمين مسؤولية الشركات كما يلي</p>

              <div class="tabkyfet-ar">
                <div class="tabkeyfet-txt-ar">تأمين المسؤولية العامة - تغطية المسؤولية الناشئة عن عمليات المؤمن له أو مبانيه تجاه الغير</div>
                <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
                <div class="tabkeyfet-txt-ar">تأمين مسؤولية المنتجات - تغطية الأضرار التي تلحق بالممتلكات أو الإصابات الجسدية الناجمة عن منتجات المؤمن له أو العمل المنجز</div>
                <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
                <div class="tabkeyfet-txt-ar">المسؤولية عن الأضرار البيئية - مطالبات التلوث الناجم عن أنشطة المؤمن له</div>
                <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
                <div class="tabkeyfet-txt-ar">حلول إدارة الأزمات - حلول تأمين إدارة الأزمات واسعة النطاق التي تشمل تلوث المنتجات وتأمين سحب المنتجات بالإضافة إلى تغطية أعمال الإرهاب والعنف السياسي بالتأمين</div>
                <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
                <div class="tabkeyfet-txt-ar">تأمين التجارب السريرية - يغطي المسؤولية القانونية للرعاة (شركات الأدوية) والمحققين (الأطباء والمستشفيات ومؤسسات البحوث السريرية) الناشئة عن التجارب السريرية</div>
                <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
                <div class="tabkeyfet-txt-ar">مسؤولية صاحب العمل / تأمين المديرين والموظفين - تغطية مسؤولية صاحب العمل عن حوادث العمل / أمراض الموظفين. حلول مسؤولية المديرين والموظفين</div>
                <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
                <div class="tabkeyfet-txt-ar">تأمين مسؤولية تكنولوجيا المعلومات - يحمي من التعرض للمسؤولية الناشئة على أساس الخسارة المالية البحتة: على سبيل المثال، التعدي على حقوق الخصوصية، والنقل غير المقصود لفيروسات الكمبيوتر، والعبث و "التهديدات الإلكترونية" الأخرى</div>
                <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
                <div class="tabkeyfet-txt-ar">تأمين مسؤولية الإدارة - يتم تغطيته من خلال خدمات الخطوط المالية لدينا، بما في ذلك تأمين أعضاء مجلس الإدارة والموظفين والتأمين ضد المسؤولية المهنية</div>
                <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
                <div class="tabkeyfet-txt-ar">مسؤولية الطيران والفضاء - يتم تغطيتها من خلال فرق تأمين الطيران لدينا لشركات الطيران وصناعة الطيران. تغطية الأضرار المادية والمسؤولية للمصنعين والموردين وكذلك للمطارات والمطارات ومعيدي الوقود ومقدمي الخدمات المرتبطين بها</div>
                <div class="tabkeyfet-img-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
              </div>
              
              <h3 class="tab-whykrinsu-title-ar">ما الذي يُميز شركة كيمجي رامداس لخدمات التأمين عن غيرها؟</h3>
              
              <div class="tab-whykrinsu-pins-list-ar">
                <div class="tab-whykrinsu-pinlft-two-ar">خدمات المطالبات الفورية <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> </div>
                <div class="tab-whykrinsu-pinlft-one-ar">أقل الأسعار <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> </div>
                <div class="tab-whykrinsu-pinlft-two-ar">أفضل ممارسات صناعة التأمين <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> </div>
                <div class="tab-whykrinsu-pinlft-one-ar">مقارنات عروض أسعار واسعة <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> </div>
              </div>
          
          {/* ask for quotes button starts here */}
            <div className="askquto-btn-sec-ar">
              <a href="/omanbr/contactus" className="askquto-btn-ar">للإستفسار</a>
            </div>
            {/* ask for quotes button starts here */}
            
            </div>
          </div>
        </div>
      </div>
      {/* TAB-VIEW AND TABS SECTION ENDS HERE */}

      {/* MOBILE PAGE STARTS HERE */}
      <div class="liabilityinsu-tab-imagebannermain-ar hidden-desktop hidden-md-device hidden-lg">
        <div class="dropdown-sec">
          <select class="form-select" onChange={(e) => window.location.href = e.target.value}>
            <option value={"project-insurance-ar"}>تأمين المشاريع </option>
            <option value={"property-insurance-ar"}>تأمين الممتلكات</option>
            <option value={"terrorism-and-political-risk-insurance-ar"}>التأمين ضد الإرهاب والمخاطر السياسية </option>
            <option value={"motor-fleet-insurance-ar"} >تأمين أسطول المركبات</option>
            <option value={"group-health-insurance-ar"}>التأمين الصحي الجماعي</option>
            <option value={"group-life-insurance-ar"}>التأمين الجماعي على الحياة</option>
            <option value={"fidelity-guarantee-insurance-ar"}>تأمين ضد حالات خيانة الأمانة</option>
            <option value={"burglary-insurance-ar"}>التأمين ضد السرقة</option>
            <option value={"workmen-compensation-insurance-ar"}>تأمين لتعويض العمال</option>
            <option value={"group-personal-accident-insurance-ar"}>التأمين الجماعي ضد الحوادث الشخصية</option>
            <option value={"cyber-crime-insurance-ar"}>التأمين ضد الجرائم الإلكترونية</option>
            <option value={"jewellers-block-insurance-ar"}>التأمين على المجوهرات</option>
            <option value={"stock-throughput-insurance-ar"}>تأمين صافي المخزون</option>
            <option value={"hauliers-full-value-cargo-insurance-ar"}>تأمين كامل القيمة بالنسبة للبضائع الخاصة بالمتعهدين بالنقل</option>
            <option value={"speciality-risk-event-insurance-ar"}>مخاطر التخصص / التأمين أثناء الفعاليات</option>
            <option value={"liability-insurance-ar"} selected class="active">التأمين عن المسؤولية</option>
            <option value={"marine-insurance-ar"}>التأمين البحري</option>
            <option value={"energy-insurance-ar"}>التأمين على الطاقة</option>
          </select>
        </div>
        <div class="liabilityinsu-mob-main-ar">
          <h1 class="liabilityinsu-banner-heading-ar">التأمين عن المسؤولية</h1>
          <div class="liabilityinsu-mob-img-ar">
            <img src={process.env.PUBLIC_URL + "/businessinsurance_images/tab_images/liability_insurance_ar.png"} alt="التأمين عن المسؤولية" />
          </div>

          <p class="liabilityinsu-mob-txt-ar">تنشأ التعرضات الحديثة لتأمين مسؤولية الأعمال من عدة مصادر: من أطراف ثالثة، من المنتجات، من البيئة، من المخاطر الناشئة. إنها تتزايد في الحجم وتعقيد التفاصيل، لكنها تظل متشابهة في بُعد واحد حاسم - طبيعتها طويلة الأجل.</p>

          <p class="liabilityinsu-mob-txt-ar">تواجه الشركات الكبرى مخاطر المسؤولية التجارية عبر مواقع متعددة في جميع أنحاء العالم تحتاج إلى شريك موثوق طويل الأجل مع امتداد عالمي.</p>

          <p class="liabilityinsu-mob-txt-ar">تقدم شركة شركة كيمجي رامداس لخدمات التأمين التي تعد أيضًا شركاء شبكة عالمية لشركة  ويليس تاورز واتسون في عمان الخدمات المالية</p>

          <p class="liabilityinsu-mob-txt-ar">نحن نواجه هذا التحدي من خلال فريق من الخبراء من شركات التأمين والمتخصصين في المطالبات واستشارات المخاطر (بما في ذلك المحامين والمهندسين والعلماء والمتخصصين في الصناعة) مدعومين بقدرة كبيرة لمواجهة أكبر تحديات تأمين المسؤولية التجارية، المضمنة في شبكة خدمة في أكثر من 160 دولة حول العالم.</p>

          <h3 class="liabilityinsu-subtitle-ar">التغطية الرئيسية/ تأمين المسؤولية</h3>

          <p class="liabilityinsu-mob-txt-ar">نظرة عامة على مخاطر تأمين مسؤولية الشركات كما يلي</p>

          <div class="liabilityinsu-pins-list-mob-ar">
            <div class="liabilityinsu-pins-list-mob-item-ar">تأمين المسؤولية العامة - تغطية المسؤولية الناشئة عن عمليات المؤمن له أو مبانيه تجاه الغير</div>

            <div class="liabilityinsu-pins-list-mob-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
            <div class="liabilityinsu-pins-list-mob-item-ar">تأمين مسؤولية المنتجات - تغطية الأضرار التي تلحق بالممتلكات أو الإصابات الجسدية الناجمة عن منتجات المؤمن له أو العمل المنجز</div>

            <div class="liabilityinsu-pins-list-mob-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
            <div class="liabilityinsu-pins-list-mob-item-ar">المسؤولية عن الأضرار البيئية - مطالبات التلوث الناجم عن أنشطة المؤمن له</div>

            <div class="liabilityinsu-pins-list-mob-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
            <div class="liabilityinsu-pins-list-mob-item-ar">حلول إدارة الأزمات - حلول تأمين إدارة الأزمات واسعة النطاق التي تشمل تلوث المنتجات وتأمين سحب المنتجات بالإضافة إلى تغطية أعمال الإرهاب والعنف السياسي بالتأمين</div>

            <div class="liabilityinsu-pins-list-mob-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
            <div class="liabilityinsu-pins-list-mob-item-ar">تأمين التجارب السريرية - يغطي المسؤولية القانونية للرعاة (شركات الأدوية) والمحققين (الأطباء والمستشفيات ومؤسسات البحوث السريرية) الناشئة عن التجارب السريرية</div>

            <div class="liabilityinsu-pins-list-mob-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
            <div class="liabilityinsu-pins-list-mob-item-ar">مسؤولية صاحب العمل / تأمين المديرين والموظفين - تغطية مسؤولية صاحب العمل عن حوادث العمل / أمراض الموظفين. حلول مسؤولية المديرين والموظفين</div>

            <div class="liabilityinsu-pins-list-mob-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
            <div class="liabilityinsu-pins-list-mob-item-ar">تأمين مسؤولية تكنولوجيا المعلومات - يحمي من التعرض للمسؤولية الناشئة على أساس الخسارة المالية البحتة: على سبيل المثال، التعدي على حقوق الخصوصية، والنقل غير المقصود لفيروسات الكمبيوتر، والعبث و "التهديدات الإلكترونية" الأخرى</div>

            <div class="liabilityinsu-pins-list-mob-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
            <div class="liabilityinsu-pins-list-mob-item-ar">تأمين مسؤولية الإدارة - يتم تغطيته من خلال خدمات الخطوط المالية لدينا، بما في ذلك تأمين أعضاء مجلس الإدارة والموظفين والتأمين ضد المسؤولية المهنية</div>

            <div class="liabilityinsu-pins-list-mob-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>
            <div class="liabilityinsu-pins-list-mob-item-ar">مسؤولية الطيران والفضاء - يتم تغطيتها من خلال فرق تأمين الطيران لدينا لشركات الطيران وصناعة الطيران. تغطية الأضرار المادية والمسؤولية للمصنعين والموردين وكذلك للمطارات والمطارات ومعيدي الوقود ومقدمي الخدمات المرتبطين بها </div>
            <div class="liabilityinsu-pins-list-mob-itemimg-ar"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /></div>

          </div>
          <h3 class="liabilityinsu-whykrinsu-mob-title-ar">ما الذي يُميز شركة كيمجي رامداس لخدمات التأمين عن غيرها؟</h3>

          <div class="liabilityinsu-mob-whykrlist-ar">
            <div class="liabilityinsu-mob-whykrlist-item-ar">أقل الأسعار <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
            <div class="liabilityinsu-mob-whykrlist-item-ar">خدمات المطالبات الفورية <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
            <div class="liabilityinsu-mob-whykrlist-item-ar">مقارنات عروض أسعار واسعة <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
            <div class="liabilityinsu-mob-whykrlist-item-ar">أفضل ممارسات صناعة التأمين <img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield" /> </div>
          </div>
          
          {/* ask for quotes button starts here */}
            <div className="askquto-btn-sec-ar">
              <a href="/omanbr/contactus" className="askquto-btn-ar">للإستفسار</a>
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

export default ARLiabilityInsurance;
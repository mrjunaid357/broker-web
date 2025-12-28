import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import HeaderEN from "../../headerEN/headeren";
import FooterEN from "../../footerEN/footer";
import './motorinsurance.scss';

const MotorInsurance = () => {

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
      <HeaderEN />
      {/* DESK TOP AND TABS SECTION STARTS HERE */}
      {/* <div class="d-none d-md-block"> */}
      <div className="dsk-tab-btn-viewmode-en">
        <div class="motorinsu-tab-imagebannermain-en">
          <div class="motorinsu-banner-con-en">
            <div class="motorinsutab-banne-sec-en">
              <h1 class="motorinsu-banner-heading-en">Personal Insurance</h1>
              {/* TAB BUTTON SECTION STARTS HERE */}
              <div class="motorinsu-tab-btn-en">
                <div class="artinsu-tab-btn-item-active-en" onClick={() => window.location.href = "motor-insurance"}>Motor Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "travel-insurance"}>Travel Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "personal-accident"}>Personal Accident Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "relocation-insurance"}>Relocation Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "health-insurance"}>Health Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "art-insurance"}>Art insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "golf-insurance"}>Golf Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "housemaid-insurance"}>Housemaid Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "yacht-insurance"}>Yacht Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "home-insurance"}>Home Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "life-insurance"}>Life Insurance</div>
              </div>
              {/* TAB BUTTON SECTION ENDS HERE */}
            </div>
          </div>
        </div>
        <div class="motorinsu-banner-con-en">
          <div class="motorinsu-bdy-en">
            <div class="motorinsu-dflex-en">
              {/* LEFT SIDE IMAGE SECTION STARTS HERE */}
              <div class="motorinsu-dlex-lft-en">
                <h2 class="pagetitle-en">Motor Insurance</h2>
                <p class="pg-txt-con">Are you considering buying your first Car or are you still satisfied with your present car and need some protection in the form of an Insurance policy? KR Insurance Services provides you with a multitude of Motor Insurance services and also offers some unique features for motor insurance policies. These features include a choice between a comprehensive Insurance Coverage or a Third party Insurance policy. In the event if you own a High-valued vehicle, KR Insurance Services also assist you in making a customized Tailor made insurance plan suiting to all of your needs. All these plans are available at an affordable premium with an assured high-quality services.</p>

                <p class="pg-txt-con">The value added services as offered by KR Insurance Services are -</p>

                <div class="motorinsu-keyfeatures-en">
                  <div class="motorinsu-keyfeatures-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                  <div class="motorinsu-keyfeatures-item-en">Door delivery services – policy can be arranged to individual customer at their door steps.</div>
                  <div class="motorinsu-keyfeatures-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                  <div class="motorinsu-keyfeatures-item-en">Blanket discounted rates for large motor fleets.</div>
                  <div class="motorinsu-keyfeatures-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                  <div class="motorinsu-keyfeatures-item-en">Red carpet services at our preferred garages for repairs.</div>
                  <div class="motorinsu-keyfeatures-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                  <div class="motorinsu-keyfeatures-item-en">Discount coupons for washing and servicing of vehicles through our network garages (optional).</div>
                </div>

              </div>
              {/* LEFT SIDE IMAGE SECTION ENDS HERE */}
              {/* RIGHT SIDE IMAGE SECTION STARTS HERE */}
              <div class="motorinsu-dlex-rgt-en">
                <img src={process.env.PUBLIC_URL + "/personalinsurance_images/tab_images/motor_insurance.png"} alt="motor insurance" />
              </div>
              {/* RIGHT SIDE IMAGE SECTION ENDS HERE */}
            </div>
            <div class="motorinsu-kft-en">
              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Availability of alternate vehicles for urgent requirements on paid basis (on paid basis).</div>
              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Dedicated service manager for assisting on claim documentations, claim registration till claim settlement.</div>
              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">We are the only Insurance broker who has got in-house automobile garages authorized by many reputed insurance companies in Oman. We can provide high end and prompt repair services to your vehicles. (A rated garage ; ROP approved ; POD approved; MOD vehicles)</div>
            </div>

            <p class="pg-txt-con">We are also specialized in designing tailor made products for High Value Vehicles, e.g. Ferrari, Aston Martin, Bentley and Royce, etc. trucks, tankers, busses, saloon, SUV & other special Types of vehicles.</p>

            <p class="pg-txt-con">We take the complete responsibility of claim settlement from claim intimation to the delivery of vehicle from garages.</p>

            <h3 class="motorinsu-page-sbu-title-en">Main Cover / Motor Insurance</h3>

            <p class="motorinsu-txt-con">Key features of Motor Insurance covers and what do they cover:-</p>
            <br />
            {/* QUESTION SECTION STARTS HERE */}
            <div class="motorinsu-kft-en">
              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Comprehensive or Third Party insurance covers.</div>

              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Cover for third party damages – property damages & bodily injury.</div>

              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Own damages to the Insured vehicles because of named perils like road accidents, collision, overturning, theft, malicious harm, hearth and explosion and natural calamities.</div>

              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Personal accident cover.</div>

              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Road side assistance.</div>

              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Agency repair options.</div>

              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Cover for depreciation of spare parts.</div>

              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Off-road cover.</div>

              <div class="motorinsu-kft-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="motorinsu-kft-item-en">Medical Expenses cover</div>
            </div>
            {/* QUESTION SECTION ENDS HERE */}

            <h3 class="motorinsu-whykrinsu-title-en">Why KR Insurance Services ?</h3>
            <div class="clearfix"></div>

            <div class="motorinsu-pins-list-en">
              <div class="motorinsu-lt-one-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Lowest Quotations</div>
              <div class="motorinsu-lt-two-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Prompt Claim Services</div>
              <div class="motorinsu-lt-one-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Wide Quote Comparisons</div>
              <div class="motorinsu-lt-two-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Best Insurance Industry Practices</div>
            </div>
            {/* ask for quotes button starts here */}
            <div className="askquto-btn-sec">
                    <a href="/omanbr/contactus" className="askquto-btn">Ask for Quotes</a>
                  </div>
            {/* ask for quotes button starts here */}
          </div>
        </div>
      </div>
      {/* DESK TOP AND TABS SECTION ENDS HERE */}

      {/* TAB-VIEW AND TABS SECTION STARTS HERE */}
      <div className="tab-btn-viewmode-en">
        <div class="motorinsu-tab-imagebannermain-en">
          <div class="motorinsu-banner-con-en">
            <div class="motorinsutab-banne-sec-en">
              <h1 class="motorinsu-banner-heading-en">Personal Insurance</h1>
              {/* TAB BUTTON SECTION STARTS HERE */}
              <div class="motorinsu-tab-btn-en">
                <div class="artinsu-tab-btn-item-active-en" onClick={() => window.location.href = "motor-insurance"}>Motor Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "travel-insurance"}>Travel Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "personal-accident"}>Personal Accident Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "relocation-insurance"}>Relocation Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "health-insurance"}>Health Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "art-insurance"}>Art insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "golf-insurance"}>Golf Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "housemaid-insurance"}>Housemaid Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "yacht-insurance"}>Yacht Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "home-insurance"}>Home Insurance</div>
                <div class="artinsu-tab-btn-item-en" onClick={() => window.location.href = "life-insurance"}>Life Insurance</div>
              </div>
              {/* TAB BUTTON SECTION ENDS HERE */}
            </div>
          </div>
        </div>
        <div class="motorinsu-banner-con-en">
          <div className="tab-imgtxt-en">
            <h2>Motor Insurance</h2>
            <div className="tabs-cont-en">
              <img className="rgt-img-en" src={process.env.PUBLIC_URL + "/personalinsurance_images/tab_images/motor_insurance.png"} alt="motor insurance" />
              <p>Are you considering buying your first Car or are you still satisfied with your present car and need some protection in the form of an Insurance policy? KR Insurance Services provides you with a multitude of Motor Insurance services and also offers some unique features for motor insurance policies. These features include a choice between a comprehensive Insurance Coverage or a Third party Insurance policy. In the event if you own a High-valued vehicle, KR Insurance Services also assist you in making a customized Tailor made insurance plan suiting to all of your needs. All these plans are available at an affordable premium with an assured high-quality services.</p>
            <p>The value added services as offered by KR Insurance Services are -</p>
            <div class="tabkyfet-en">
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Door delivery services – policy can be arranged to individual customer at their door steps.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Blanket discounted rates for large motor fleets.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Red carpet services at our preferred garages for repairs.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Discount coupons for washing and servicing of vehicles through our network garages (optional).</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Availability of alternate vehicles for urgent requirements on paid basis (on paid basis).</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Dedicated service manager for assisting on claim documentations, claim registration till claim settlement.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">We are the only Insurance broker who has got in-house automobile garages authorized by many reputed insurance companies in Oman. We can provide high end and prompt repair services to your vehicles. (A rated garage ; ROP approved ; POD approved; MOD vehicles)</div>
            </div>

            <p>We are also specialized in designing tailor made products for High Value Vehicles, e.g. Ferrari, Aston Martin, Bentley and Royce, etc. trucks, tankers, busses, saloon, SUV & other special Types of vehicles.</p>

            <p>We take the complete responsibility of claim settlement from claim intimation to the delivery of vehicle from garages.</p>

            <h3 class="motorinsu-page-sbu-title-en">Main Cover / Motor Insurance</h3>

            <p>Key features of Motor Insurance covers and what do they cover:-</p>

            <div class="tabkyfet-en">
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Comprehensive or Third Party insurance covers.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Cover for third party damages - property damages & bodily injury.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Own damages to the Insured vehicles because of named perils like road accidents, collision, overturning, theft, malicious harm, hearth and explosion and natural calamities.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Personal accident cover.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Road side assistance.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Agency repair options.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Cover for depreciation of spare parts.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Off-road cover.</div>
              <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
              <div class="tabkeyfet-txt-en">Medical Expenses cover</div>
            </div>
            
            <h3 class="tab-whykrinsu-title-en">Why KR Insurance Services ?</h3>

            <div class="tab-whykrinsu-pins-list-en">
              <div class="tab-whykrinsu-pinlft-one-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Lowest Quotations</div>
              <div class="tab-whykrinsu-pinlft-two-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Prompt Claim Services</div>
              <div class="tab-whykrinsu-pinlft-one-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Wide Quote Comparisons</div>
              <div class="tab-whykrinsu-pinlft-two-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Best Insurance Industry Practices</div>
            </div>

            {/* ask for quotes button starts here */}
            <div className="askquto-btn-sec">
              <a href="/omanbr/contactus" className="askquto-btn">Ask for Quotes</a>
            </div>
            {/* ask for quotes button starts here */}

            </div>
          </div>
          
        </div>
      </div>
      {/* TAB-VIEW AND TABS SECTION ENDS HERE */}

      {/* MOBILE PAGE STARTS HERE */}
      <div class="motorinsu-tab-imagebannermain-en hidden-desktop hidden-md-device hidden-lg">
        <div class="dropdown-sec">
          <select class="form-select" onChange={(e) => window.location.href = e.target.value}>
            <option value={"motor-insurance"} selected class="active">Motor Insurance</option>
            <option value={"travel-insurance"}>Travel Insurance</option>
            <option value={"personal-accident"}>Personal Accident Insurance</option>
            <option value={"relocation-insurance"}>Relocation Insurance</option>
            <option value={"health-insurance"}>Health Insurance</option>
            <option value={"art-insurance"}>Art insurance</option>
            <option value={"golf-insurance"}>Golf Insurance</option>
            <option value={"housemaid-insurance"}>Housemaid Insurance</option>
            <option value={"home-insurance"}>Home Insurance</option>
            <option value={"yacht-insurance"}>Yacht Insurance</option>
            <option value={"life-insurance"}>Life Insurance</option>
          </select>
        </div>
        <div class="motorinsu-mob-main-en">
          <h1 class="motorinsu-banner-heading-en">Motor Insurance</h1>
          <div class="motorinsu-mob-img-en">
            <img src={process.env.PUBLIC_URL + "/personalinsurance_images/tab_images/motor_insurance.png"} alt="motor insurance" />
          </div>
          <p class="motorinsu-mob-txt-en">Are you considering buying your first Car or are you still satisfied with your present car and need some protection in the form of an Insurance policy? KR Insurance Services provides you with a multitude of Motor Insurance services and also offers some unique features for motor insurance policies. These features include a choice between a comprehensive Insurance Coverage or a Third party Insurance policy. In the event if you own a High-valued vehicle, KR Insurance Services also assist you in making a customized Tailor made insurance plan suiting to all of your needs. All these plans are available at an affordable premium with an assured high-quality services.</p>

          <p class="motorinsu-mob-txt-en">The value added services as offered by KR Insurance Services are -</p>

          <div class="motorinsu-mob-keyfeatures-en">
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Door delivery services – policy can be arranged to individual customer at their door steps.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Blanket discounted rates for large motor fleets.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Red carpet services at our preferred garages for repairs.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Discount coupons for washing and servicing of vehicles through our network garages (optional).</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Availability of alternate vehicles for urgent requirements on paid basis (on paid basis).</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Dedicated service manager for assisting on claim documentations, claim registration till claim settlement.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">We are the only Insurance broker who has got in-house automobile garages authorized by many reputed insurance companies in Oman. We can provide high end and prompt repair services to your vehicles. (A rated garage ; ROP approved ; POD approved; MOD vehicles)</div>
          </div>

          <p class="motorinsu-mob-txt-en">We are also specialized in designing tailor made products for High Value Vehicles, e.g. Ferrari, Aston Martin, Bentley and Royce, etc. trucks, tankers, busses, saloon, SUV & other special Types of vehicles.</p>

          <p class="motorinsu-mob-txt-en">We take the complete responsibility of claim settlement from claim intimation to the delivery of vehicle from garages.</p>

          <h3 class="motorinsu-subtitle-en">Main Cover / Motor Insurance</h3>

          <p class="motorinsu-mob-txt-en">Key features of Motor Insurance covers and what do they cover:-</p>

          <h4 class="motorinsu-subtitle-en">The key features of Travel Insurance are - </h4>

          {/* QUESTION SECTION STARTS HERE */}
          <div class="motorinsu-mob-keyfeatures-en">
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Comprehensive or Third Party insurance covers.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Cover for third party damages – property damages & bodily injury.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Own damages to the Insured vehicles because of named perils like road accidents, collision, overturning, theft, malicious harm, hearth and explosion and natural calamities.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Personal accident cover.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Road side assistance.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Agency repair options.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Cover for depreciation of spare parts.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Off-road cover.</div>
            <div class="motorinsu-mob-keyfeatures-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
            <div class="motorinsu-mob-keyfeatures-q-en">Medical Expenses cover</div>
          </div>
          {/* QUESTION SECTION ENDS HERE */}

          <h3 class="motorinsu-whykrinsu-mob-title-en">Why KR Insurance Services ?</h3>
          
          <div class="motorinsu-mob-whykrlist-en">
            <div class="motorinsu-mob-whykrlist-item-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Lowest Quotations</div>
            <div class="motorinsu-mob-whykrlist-item-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Prompt Claim Services</div>
            <div class="motorinsu-mob-whykrlist-item-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Wide Quote Comparisons</div>
            <div class="motorinsu-mob-whykrlist-item-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /> Best Insurance Industry Practices</div>
          </div>
          {/* ask for quotes button starts here */}
          <div className="askquto-btn-sec">
                    <a href="/omanbr/contactus" className="askquto-btn">Ask for Quotes</a>
                  </div>
            {/* ask for quotes button starts here */}
        </div>
      </div>
      {/* MOBILE PAGE ENDS HERE */}

      {/* FOOTER SECTION STARTS HERE */}
      <FooterEN />
      {/* FOOTER SECTION ENDS HERE */}
    </div>
  );
}

export default MotorInsurance;
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import HeaderEN from "../../headerEN/headeren";
import FooterEN from "../../footerEN/footer";
import './motorfleetinsurance.scss';

const MotorFleetInsurance = () => {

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
      <div class="dsk-tab-btn-viewmode-en">
        <div class="motorfleetinsu-tab-imagebannermain-en">
          <div class="motorfleetinsu-banner-con-en">
            <div class="motorfleetinsutab-banne-sec-en">
              <h1 class="motorfleetinsu-banner-heading-en">Business Insurance</h1>
              {/* TAB BUTTON SECTION STARTS HERE */}
              <div class="grpacc-covinsu-tab-btn-en">
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "property-insurance"}>Property Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "project-insurance"}>Project Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "terrorism-and-political-risk-insurance"}>Terrorism and Political Risk Insurance</div>
                <div class="grpacc-insu-tab-btn-item-active-en" onClick={() => window.location.href = "motor-fleet-insurance"}>Motor Fleet Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "group-health-insurance"}>Group Health Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "group-life-insurance"}>Group Life Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "fidelity-guarantee-insurance"}>Fidelity Guarantee Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href ="burglary-insurance"}>Burglary Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "workmen-compensation-insurance"}>Workmen Compensation Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "group-personal-accident-insurance"}>Group Personal Accident Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "cyber-crime-insurance"}>Cyber Crime Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "jewellers-block-insurance"}>Jewellers Block Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "stock-throughput-insurance"}>Stock Throughput Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "hauliers-full-value-cargo-insurance"}>Hauliers Full Value Cargo Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "speciality-risk-event-insurance"}>Speciality Risk / Event Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "liability-insurance"}>Liability Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "marine-insurance"}>Marine Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "energy-insurance"}>Energy Insurance</div>
              </div>
              {/* TAB BUTTON SECTION ENDS HERE */}
            </div>
          </div>
        </div>
        <div class="motorfleetinsu-banner-con-en">
          <div class="motorfleetinsu-bdy-en">
            <div class="motorfleetinsu-dflex-en">
              {/* LEFT SIDE IMAGE SECTION STARTS HERE */}
              <div class="motorfleetinsu-dlex-lft-en">
                <h2 class="pagetitle-en">Motor Fleet Insurance</h2>

                <p class="pg-txt-con">KR Insurance Services helps you to insure vehicles under a single policy (Motor Fleet Insurance) to ease you from the burden of insuring them individually. Moreover, there is only one renewal date, one payment plan and one point of contact which is a big advantage and time saver when you have to deal with claims or when you’re adding or removing vehicles from your existing policy.</p>

                <p class="pg-txt-con">If you have several vehicles that need to be insured, then look no further than KR Insurance Fleets & Vehicles Insurance solutions. Whether you own several High Goods Vehicles (HGVs) or a fleet of private cars, our policy can be tailored to your needs to ensure that your business will be constantly moving and delivering real results, whatever happens! KR Insurance Services provides tailored coverage to match your needs and will provide you with the correct automotive vehicle insurance at the right value.</p>

                <p class="pg-txt-con"><strong>The value added services as offered by KR Insurance Services are -</strong></p>


                <div class="motorfleetinsu-keypoint-en">
                  <div class="motorfleetinsu-keypoint-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
                  <div class="motorfleetinsu-keypoint-item-en">Dedicated service manager for assisting on claim documentations, claim registration till claim settlement.</div>
                  <div class="motorfleetinsu-keypoint-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
                  <div class="motorfleetinsu-keypoint-item-en">Blanket discounted rates for large motor fleets.</div>
                  <div class="motorfleetinsu-keypoint-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
                  <div class="motorfleetinsu-keypoint-item-en">Ease in uploading policy in ROP website and status update.</div>
                  <div class="motorfleetinsu-keypoint-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
                  <div class="motorfleetinsu-keypoint-item-en">Red carpet services at our preferred garages for repairs.</div>
                </div>

              </div>
              {/* LEFT SIDE IMAGE SECTION ENDS HERE */}
              {/* RIGHT SIDE IMAGE SECTION STARTS HERE */}
              <div class="motorfleetinsu-dlex-rgt-en">
                <img src={process.env.PUBLIC_URL + "/businessinsurance_images/tab_images/motor_fleet_insurance.png"} alt="Motor Fleet Insurance" />
              </div>
              {/* RIGHT SIDE IMAGE SECTION ENDS HERE */}
            </div>
            <div class="motorfleetinsu-kpnt-en">
              <div class="motorfleetinsu-kpnt-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-kpnt-item-en">Discount coupons for washing and servicing of vehicles through our network garages (optional).</div>

              <div class="motorfleetinsu-kpnt-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-kpnt-item-en">Availability of alternate vehicles for urgent requirements on paid basis (on paid basis).</div>

              <div class="motorfleetinsu-kpnt-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-kpnt-item-en">We are the only Insurance broker who has got in-house automobile garages authorized by many reputed insurance companies in Oman. We can provide high end and prompt repair services to your vehicles. (A rated garage ; ROP approved ; POD approved; MOD vehicles)</div>

            </div>

            <p class="motorfleetinsu-txt-con">We are also specialized in designing tailor made products for High Value Vehicles, e.g. Ferrari, Aston Martin, Bentley and Royce, etc. trucks, tankers, busses, saloon, SUV & other special Types of vehicles.</p>

            <h3 class="motorfleetinsu-page-sbu-title-en">Main Cover / Motor Fleet Insurance</h3>

            <p class="motorfleetinsu-txt-con">Typical options amongst others embody breakdown, recovery help and own accident advantages.</p>

            <div class="motorfleetinsu-pins-list-dsk-en">
              <div class="motorfleetinsu-pins-list-dsk-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-pins-list-dsk-item-en">Our Motor Fleet product provides Comprehensive or Third Party insurance covers.</div>

              <div class="motorfleetinsu-pins-list-dsk-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-pins-list-dsk-item-en">Cover for third party damages – property damages &amp; bodily injury.</div>

              <div class="motorfleetinsu-pins-list-dsk-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-pins-list-dsk-item-en">Own damages to the Insured vehicles because of named perils like road accidents, collision, overturning, theft, malicious harm, hearth and explosion and natural calamities.</div>

              <div class="motorfleetinsu-pins-list-dsk-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-pins-list-dsk-item-en">Personal accident cover.</div>

              <div class="motorfleetinsu-pins-list-dsk-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-pins-list-dsk-item-en">Road side assistance.</div>

              <div class="motorfleetinsu-pins-list-dsk-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-pins-list-dsk-item-en">Agency repair options.</div>

              <div class="motorfleetinsu-pins-list-dsk-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-pins-list-dsk-item-en">Cover for depreciation of spare parts.</div>

              <div class="motorfleetinsu-pins-list-dsk-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-pins-list-dsk-item-en">Off-road cover.</div>

              <div class="motorfleetinsu-pins-list-dsk-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
              <div class="motorfleetinsu-pins-list-dsk-item-en">Medical Expenses cover</div>
            </div>
            <h3 class="motorfleetinsu-whykrinsu-title-en">Why KR Insurance Services ?</h3>
            <div class="clearfix"></div>

            <div class="motorfleetinsu-pins-list-dksp-en">
              <div class="motorfleetinsu-lt-one-dksp-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /> Lowest Quotations</div>
              <div class="motorfleetinsu-lt-two-dksp-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /> Prompt Claim Services</div>
              <div class="motorfleetinsu-lt-one-dksp-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /> Wide Quote Comparisons</div>
              <div class="motorfleetinsu-lt-two-dksp-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /> Best Insurance Industry Practices</div>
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
        <div class="motorfleetinsu-tab-imagebannermain-en">
          <div class="motorfleetinsu-banner-con-en">
            <div class="motorfleetinsutab-banne-sec-en">
              <h1 class="motorfleetinsu-banner-heading-en">Business Insurance</h1>
              {/* TAB BUTTON SECTION STARTS HERE */}
              <div class="grpacc-covinsu-tab-btn-en">
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "property-insurance"}>Property Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "project-insurance"}>Project Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "terrorism-and-political-risk-insurance"}>Terrorism and Political Risk Insurance</div>
                <div class="grpacc-insu-tab-btn-item-active-en" onClick={() => window.location.href = "motor-fleet-insurance"}>Motor Fleet Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "group-health-insurance"}>Group Health Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "group-life-insurance"}>Group Life Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "fidelity-guarantee-insurance"}>Fidelity Guarantee Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href ="burglary-insurance"}>Burglary Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "workmen-compensation-insurance"}>Workmen Compensation Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "group-personal-accident-insurance"}>Group Personal Accident Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "cyber-crime-insurance"}>Cyber Crime Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "jewellers-block-insurance"}>Jewellers Block Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "stock-throughput-insurance"}>Stock Throughput Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "hauliers-full-value-cargo-insurance"}>Hauliers Full Value Cargo Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "speciality-risk-event-insurance"}>Speciality Risk / Event Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "liability-insurance"}>Liability Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "marine-insurance"}>Marine Insurance</div>
                <div class="grpacc-insu-tab-btn-item-en" onClick={() => window.location.href = "energy-insurance"}>Energy Insurance</div>
              </div>
              {/* TAB BUTTON SECTION ENDS HERE */}
            </div>
          </div>
        </div>
        <div class="motorfleetinsu-banner-con-en">
          <div className="tab-imgtxt-en">
            <h2>Motor Fleet Insurance</h2>
            <div className="tabs-cont-en">
              <img className="rgt-img-en" src={process.env.PUBLIC_URL + "/businessinsurance_images/tab_images/motor_fleet_insurance.png"} alt="Motor Fleet Insurance" />

              <p>KR Insurance Services helps you to insure vehicles under a single policy (Motor Fleet Insurance) to ease you from the burden of insuring them individually. Moreover, there is only one renewal date, one payment plan and one point of contact which is a big advantage and time saver when you have to deal with claims or when you’re adding or removing vehicles from your existing policy.</p>
              
              <p>If you have several vehicles that need to be insured, then look no further than KR Insurance Fleets & Vehicles Insurance solutions. Whether you own several High Goods Vehicles (HGVs) or a fleet of private cars, our policy can be tailored to your needs to ensure that your business will be constantly moving and delivering real results, whatever happens! KR Insurance Services provides tailored coverage to match your needs and will provide you with the correct automotive vehicle insurance at the right value.</p>
              
              <p><strong>The value added services as offered by KR Insurance Services are -</strong></p>
              
              <div class="tabkyfet-en">
                <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                <div class="tabkeyfet-txt-en">Dedicated service manager for assisting on claim documentations, claim registration till claim settlement.</div>
                <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                <div class="tabkeyfet-txt-en">Blanket discounted rates for large motor fleets.</div>
                <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                <div class="tabkeyfet-txt-en">Ease in uploading policy in ROP website and status update.</div>
                <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                <div class="tabkeyfet-txt-en">Red carpet services at our preferred garages for repairs.</div>
                <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                <div class="tabkeyfet-txt-en">Discount coupons for washing and servicing of vehicles through our network garages (optional).</div>
                <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                <div class="tabkeyfet-txt-en">Availability of alternate vehicles for urgent requirements on paid basis (on paid basis).</div>
                <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                <div class="tabkeyfet-txt-en">We are the only Insurance broker who has got in-house automobile garages authorized by many reputed insurance companies in Oman. We can provide high end and prompt repair services to your vehicles. (A rated garage ; ROP approved ; POD approved; MOD vehicles)</div>
              </div>

              <p>We are also specialized in designing tailor made products for High Value Vehicles, e.g. Ferrari, Aston Martin, Bentley and Royce, etc. trucks, tankers, busses, saloon, SUV & other special Types of vehicles.</p>

              <h3 class="tab-sub-title-en">Main Cover / Motor Fleet Insurance</h3>

              <p>Typical options amongst others embody breakdown, recovery help and own accident advantages.</p>
              
              <div class="tabkyfet-en">
                <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                <div class="tabkeyfet-txt-en">Our Motor Fleet product provides Comprehensive or Third Party insurance covers.</div>
                <div class="tabkeyfet-img-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="sheild" /></div>
                <div class="tabkeyfet-txt-en">Cover for third party damages – property damages &amp; bodily injury.</div>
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
      <div class="motorfleetinsu-tab-imagebannermain-en hidden-desktop hidden-md-device hidden-lg">
        <div class="dropdown-sec">
          <select class="form-select" onChange={(e) => window.location.href = e.target.value}>
            <option value={"property-insurance"}>Property Insurance</option>
            <option value={"project-insurance"}>Project Insurance</option>
            <option value={"terrorism-and-political-risk-insurance"}>Terrorism and Political Risk Insurance</option>
            <option value={"motor-fleet-insurance"} selected class="active">Motor Fleet Insurance</option>
            <option value={"group-health-insurance"}>Group Health Insurance</option>
            <option value={"group-life-insurance"}>Group life Insurance</option>
            <option value={"fidelity-guarantee-insurance"}>Fidelity Guarantee Insurance</option>
            <option value={"burglary-insurance"}>Burglary Insurance</option>
            <option value={"workmen-compensation-insurance"}>Workmen Compensation Insurance</option>
            <option value={"group-personal-accident-insurance"}>Group Personal Accident Insurance</option>
            <option value={"cyber-crime-insurance"}>Cyber Crime Insurance</option>
            <option value={"jewellers-block-insurance"}>Jewellers Block Insurance</option>
            <option value={"stock-throughput-insurance"}>Stock Throughput Insurance</option>
            <option value={"hauliers-full-value-cargo-insurance"}>Hauliers Full Value Cargo Insurance</option>
            <option value={"speciality-risk-event-insurance"}>Speciality Risk / Event Insurance</option>
            <option value={"liability-insurance"}>Liability Insurance</option>
            <option value={"marine-insurance"}>Marine Insurance</option>
            <option value={"energy-insurance"}>Energy Insurance</option>
          </select>
        </div>
        <div class="motorfleetinsu-mob-main-en">
          <h1 class="motorfleetinsu-banner-heading-en">Motor Fleet Insurance</h1>
          <div class="motorfleetinsu-mob-img-en">
            <img src={process.env.PUBLIC_URL + "/businessinsurance_images/tab_images/motor_fleet_insurance.png"} alt="Motor Fleet Insurance" />
          </div>

          <p class="motorfleetinsu-mob-txt-en">KR Insurance Services helps you to insure vehicles under a single policy (Motor Fleet Insurance) to ease you from the burden of insuring them individually. Moreover, there is only one renewal date, one payment plan and one point of contact which is a big advantage and time saver when you have to deal with claims or when you’re adding or removing vehicles from your existing policy.</p>

          <p class="motorfleetinsu-mob-txt-en">If you have several vehicles that need to be insured, then look no further than KR Insurance Fleets & Vehicles Insurance solutions. Whether you own several High Goods Vehicles (HGVs) or a fleet of private cars, our policy can be tailored to your needs to ensure that your business will be constantly moving and delivering real results, whatever happens! KR Insurance Services provides tailored coverage to match your needs and will provide you with the correct automotive vehicle insurance at the right value.</p>

          <p class="motorfleetinsu-mob-txt-en"><strong>The value added services as offered by KR Insurance Services are -</strong></p>

          <div class="motorfleetinsu-pins-list-mob-en">
            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Dedicated service manager for assisting on claim documentations, claim registration till claim settlement.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Blanket discounted rates for large motor fleets.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Ease in uploading policy in ROP website and status update.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Red carpet services at our preferred garages for repairs.</div>
          </div>

          <p class="motorfleetinsu-mob-txt-en">We are also specialized in designing tailor made products for High Value Vehicles, e.g. Ferrari, Aston Martin, Bentley and Royce, etc. trucks, tankers, busses, saloon, SUV & other special Types of vehicles.</p>

          <h3 class="motorfleetinsu-subtitle-en">Main Cover / Motor Fleet Insurance</h3>

          <p class="motorfleetinsu-mob-txt-en">Typical options amongst others embody breakdown, recovery help and own accident advantages.</p>

          <div class="motorfleetinsu-pins-list-mob-en">
            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Our Motor Fleet product provides Comprehensive or Third Party insurance covers.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Cover for third party damages – property damages & bodily injury.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Own damages to the Insured vehicles because of named perils like road accidents, collision, overturning, theft, malicious harm, hearth and explosion and natural calamities.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Personal accident cover.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Road side assistance.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Agency repair options.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Cover for depreciation of spare parts.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Off-road cover.</div>

            <div class="motorfleetinsu-pins-list-mob-itemimg-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /></div>
            <div class="motorfleetinsu-pins-list-mob-item-en">Medical Expenses cover</div>


          </div>
          <h3 class="motorfleetinsu-whykrinsu-mob-title-en">Why KR Insurance Services ?</h3>

          <div class="motorfleetinsu-mob-whykrlist-en">
            <div class="motorfleetinsu-mob-whykrlist-item-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /> Lowest Quotations</div>
            <div class="motorfleetinsu-mob-whykrlist-item-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /> Prompt Claim Services</div>
            <div class="motorfleetinsu-mob-whykrlist-item-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /> Wide Quote Comparisons</div>
            <div class="motorfleetinsu-mob-whykrlist-item-en"><img src={process.env.PUBLIC_URL + "/personalinsurance_images/shield.svg"} alt="shield"  /> Best Insurance Industry Practices</div>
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

export default MotorFleetInsurance;
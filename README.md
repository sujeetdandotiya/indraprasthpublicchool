# Indraprasth Public School — Dynamic MERN Website (v2)

## Sabhi Updates & Features:
1. **Direct Tab-Close Auto-Logout + 5-Minute Inactivity Auto-Logout**:
   - Browser tab seedhe cut karne par (`pagehide` / `beforeunload` + per-tab `sessionStorage` + HttpOnly session cookie) turant logout ho jata hai.
   - 5 minute tak bina activity ke bhi session automatically logout ho jata hai.
2. **Two-Tier Header & Navigation**:
   - **Top Header Strip**: School Mobile No., Email ID aur Address.
   - **Main Navbar**: Logo, `Indraprasth Public School`, `Home`, `Fees Structure`, `Admission Form`, `Contact Form`, **More Panels ▾** dropdown button, aur **Login** button.
3. **Home Page Front 3D Campus Visual & 3D GPS Bus**:
   - Home page ke front par interactive **3D Smart School Campus + Floating Graduation Cap & Books** aur Transport section mein **3D GPS School Bus**.
4. **Compact 3D Teacher Profile Cards (Private Contact)**:
   - Public teacher cards compact 3D design mein hain jisme sirf Photo, Name, Subject, Qualification aur Experience dikhta hai (**Email ID aur Mobile No. hide rakhe gaye hain**).
5. **Card-Only Fees Structure (`Admission Fee`, `Monthly Fee`, `Annual Fee`, `Transport Fee`)**:
   - Fees page par koi table nahi hai — sirf premium cards mein har class ki **Admission Fee, Monthly Fee, Annual Fee aur Transport Fee** dikhti hai.
6. **Card-Wise Admin & Teacher Dashboards**:
   - Har panel (Branding/Hero BG, Teachers, Fees Cards, Gallery, Notices, Homework, Admissions/Contacts) apni alag-alag cards mein Edit aur Delete options ke sath organized hai.
7. **Cloudinary Image Upload**:
   - Sabhi photos Cloudinary par upload hoti hain aur MongoDB mein sirf Cloudinary URL link save hota hai.

import { Settings } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import profileImage from "figma:asset/5c9db0d87949a8c82e7027c35b718bf5c2b9e0e4.png";

type ProfilePageProps = {
  onDietPreferenceClick?: () => void;
};

export function ProfilePage({ onDietPreferenceClick }: ProfilePageProps) {
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Curved Top Background */}
      <div className="relative h-32 bg-gradient-to-br from-cyan-300 to-blue-200 overflow-hidden">
        <div className="absolute -bottom-6 left-0 right-0 h-16 bg-white rounded-t-[50%]"></div>
        
        {/* Settings Button */}
        <button className="absolute top-4 right-4 p-2">
          <Settings size={28} className="text-pink-500" />
        </button>
      </div>

      {/* Profile Avatar - Positioned to overlap */}
      <div className="flex justify-center -mt-16">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-white">
          <img 
            src={profileImage} 
            alt="Profile" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Username */}
      <div className="text-center mt-4">
        <h1 className="text-3xl">Alicia</h1>
      </div>

      {/* Diet Preference Button */}
      <div className="px-6 mt-6">
        <button 
          onClick={onDietPreferenceClick}
          className="w-full py-3 px-6 border-2 border-pink-600 text-pink-600 rounded-full active:bg-pink-50 transition-colors text-center"
        >
          My Diet Preference
        </button>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-around px-12 mt-8">
        <div className="text-center">
          <div className="text-3xl">0</div>
          <div className="text-gray-600 mt-1">ratings</div>
        </div>
        <div className="text-center">
          <div className="text-3xl">0</div>
          <div className="text-gray-600 mt-1">tips</div>
        </div>
        <div className="text-center">
          <div className="text-3xl">0</div>
          <div className="text-gray-600 mt-1">photos</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8">
        <Tabs defaultValue="saved" className="w-full">
          <TabsList className="w-full bg-transparent border-b border-gray-200 rounded-none h-auto p-0">
            <TabsTrigger 
              value="saved" 
              className="flex-1 data-[state=active]:text-pink-600 data-[state=active]:border-b-2 data-[state=active]:border-pink-600 rounded-none pb-3 data-[state=active]:shadow-none"
            >
              <span className="font-semibold">Saved Recipes</span>
            </TabsTrigger>
            <TabsTrigger 
              value="cookbooks" 
              className="flex-1 data-[state=active]:text-pink-600 data-[state=active]:border-b-2 data-[state=active]:border-pink-600 rounded-none pb-3 data-[state=active]:shadow-none"
            >
              <span className="font-semibold">Cookbooks</span>
            </TabsTrigger>
            <TabsTrigger 
              value="activity" 
              className="flex-1 data-[state=active]:text-pink-600 data-[state=active]:border-b-2 data-[state=active]:border-pink-600 rounded-none pb-3 data-[state=active]:shadow-none"
            >
              <span className="font-semibold">Activity</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="saved" className="mt-0">
            <div className="flex flex-col items-center justify-center py-16 px-8">
              {/* Onion Illustration */}
              <svg width="120" height="140" viewBox="0 0 120 140" fill="none" className="mb-6">
                {/* Onion body */}
                <ellipse cx="60" cy="85" rx="45" ry="50" fill="#E91E63" />
                <ellipse cx="60" cy="85" rx="38" ry="43" fill="#D81B60" />
                <ellipse cx="60" cy="85" rx="30" ry="35" fill="#C2185B" />
                <ellipse cx="60" cy="85" rx="22" ry="27" fill="#AD1457" />
                
                {/* Onion top/leaves */}
                <path d="M 60 35 Q 50 20 45 10 Q 43 5 45 3 Q 47 1 50 3 L 60 25" fill="#4FC3F7" />
                <path d="M 60 35 Q 65 25 68 15 Q 70 8 72 5 Q 74 2 76 4 L 65 30" fill="#29B6F6" />
                <path d="M 60 35 Q 58 22 56 12 Q 55 6 56 3 Q 58 0 60 2 L 60 28" fill="#03A9F4" />
                
                {/* Onion bottom roots */}
                <ellipse cx="60" cy="135" rx="15" ry="5" fill="#C0CA33" />
                <path d="M 50 130 Q 48 135 46 138" stroke="#C0CA33" strokeWidth="2" fill="none" />
                <path d="M 60 130 Q 60 135 60 140" stroke="#C0CA33" strokeWidth="2" fill="none" />
                <path d="M 70 130 Q 72 135 74 138" stroke="#C0CA33" strokeWidth="2" fill="none" />
                
                {/* Face */}
                <ellipse cx="50" cy="80" rx="4" ry="6" fill="#000" />
                <ellipse cx="70" cy="80" rx="4" ry="6" fill="#000" />
                <path d="M 45 95 Q 60 88 75 95" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>

              {/* Empty State Text */}
              <div className="text-center">
                <p className="text-xl mb-2">You haven't liked</p>
                <p className="text-xl mb-2">any recipes yet.</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="cookbooks" className="mt-0">
            <div className="flex flex-col items-center justify-center py-16 px-8">
              <p className="text-xl text-center text-gray-500">No cookbooks yet</p>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="mt-0">
            <div className="flex flex-col items-center justify-center py-16 px-8">
              <p className="text-xl text-center text-gray-500">No activity yet</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

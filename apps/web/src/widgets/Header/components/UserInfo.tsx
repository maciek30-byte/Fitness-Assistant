import React from 'react';
import { User } from 'lucide-react';

interface UserInfoProps {
  name: string;
}

const UserInfo: React.FC<UserInfoProps> = ({ name }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="p-2 bg-gradient-to-br from-[#4A7C59] to-[#87CEEB] rounded-xl">
        <User className="text-white" size={ 20 } />
      </div>
      <div>
        <h1 className="text-lg font-bold text-[#333333]">Welcome back, { name }!</h1>
        <p className="text-xs text-[#666666] hidden lg:block">Let&#39;s track your healthy journey today</p>
      </div>
    </div>
  );
};

export { UserInfo };
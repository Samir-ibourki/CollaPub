import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AUTH_COLORS, inputStyles } from "@/theme/inputStyles";

const FormInput = ({
  label,
  value,
  onChangeText,
  onBlur,
  error,
  placeholder,
  iconName,
  secureTextEntry = false,
  showPassword = false,
  setShowPassword,
  keyboardType = "default",
  autoCapitalize = "none",
  autoCorrect = false,
  returnKeyType,
  onSubmitEditing,
  blurOnSubmit,
  inputRef,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasError = Boolean(error);

  const iconColor = hasError
    ? AUTH_COLORS.danger
    : isFocused
      ? AUTH_COLORS.deepViolet
      : AUTH_COLORS.icon;

  return (
    <View style={inputStyles.inputContainer}>
      {label ? <Text style={inputStyles.label}>{label}</Text> : null}
      <View
        style={[
          inputStyles.inputWrapper,
          isFocused && inputStyles.inputFocused,
          hasError && inputStyles.inputError,
        ]}
      >
        {iconName ? (
          <Ionicons name={iconName} size={20} color={iconColor} />
        ) : null}

        <TextInput
          ref={inputRef}
          style={inputStyles.input}
          placeholder={placeholder}
          placeholderTextColor={AUTH_COLORS.textSecondary}
          selectionColor={AUTH_COLORS.violet}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            onBlur?.();
          }}
          secureTextEntry={secureTextEntry && !showPassword}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          blurOnSubmit={blurOnSubmit}
          accessibilityLabel={label || placeholder}
        />

        {secureTextEntry && setShowPassword ? (
          <TouchableOpacity
            onPress={setShowPassword}
            activeOpacity={0.7}
            style={inputStyles.eyeBtn}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? "Hide password" : "Show password"}
          >
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={AUTH_COLORS.icon}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      {hasError ? <Text style={inputStyles.errorText}>{error}</Text> : null}
    </View>
  );
};

export default FormInput;
